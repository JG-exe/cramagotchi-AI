import { DestroyRef, Injectable, inject, effect, signal } from '@angular/core';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import { SyncApiService } from './sync-api.service';
import { SessionStoreService, type AccountSession } from './session-store.service';
import { WsFactoryService, type WsLike } from './ws-factory.service';
import { MonsterStoreService } from './services/monster-store.service';
import { fromWireEvent } from './sync-protocol';

const Storage = com.cramagotchi.storage.StorageRepository;

/** localStorage key for the last server-acked sequence number. */
export const SYNC_SEQ_KEY = 'cramagotchi_sync_seq';

export type SyncStatus = 'OFFLINE' | 'SYNCING' | 'LIVE';

/** Reconnect ceiling: backoff doubles per attempt but never past this. */
const MAX_BACKOFF_MS = 30_000;

/**
 * The sync client loop (phase 3 milestone 4, docs/PHASE3-ACCOUNTS-SYNC.md).
 * Armed once at bootstrap (app.config); everything is inert while signed
 * out — ZERO network calls, status OFFLINE.
 *
 * Cycle per session (and per reconnect):
 *   1. catch-up: GET /sync/events?since=<lastSyncedSeq>, adopt a newer
 *      checkpoint (fresh device), apply each event through the KMP
 *      SyncReducer, persist lastSyncedSeq;
 *   2. drain: POST the pending outbox envelopes, drop acked entries,
 *      advance lastSyncedSeq to the highest acked seq;
 *   3. checkpoint upload: PUT the serialized state (once per cycle);
 *   4. live: open the WebSocket; broadcasts are applied like catch-up
 *      events. Other closes reconnect with backoff; 1008 means signed-out
 *      semantics. window 'online' retries a dead loop.
 */
@Injectable({ providedIn: 'root' })
export class SyncService {
  /** UI-facing lifecycle state; starts and (signed out) stays OFFLINE. */
  readonly status = signal<SyncStatus>('OFFLINE');

  /** Highest server sequence this device has applied or pushed. */
  readonly lastSyncedSeq = signal<number>(this.loadSyncedSeq());

  /** Reconnect backoff base (ms); doubled per consecutive failed attempt. */
  backoffMs = 1000;

  private readonly sessions = inject(SessionStoreService);
  private readonly store = inject(MonsterStoreService);
  private readonly api = inject(SyncApiService);
  private readonly wsFactory = inject(WsFactoryService);

  private socket: WsLike | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private reconnectAttempts = 0;
  private booting = false;
  private draining = false;
  /** The session the current loop belongs to (for drains and reconnects). */
  private activeSession: AccountSession | null = null;

  constructor() {
    // Session lifecycle: sign-in boots the loop, sign-out tears it down.
    effect(() => {
      const session = this.sessions.session();
      if (session) {
        void this.boot(session);
      } else {
        this.teardown();
      }
    });

    // Local mutations while LIVE keep flowing through the outbox. The
    // optional call tolerates the App-level test mock, which stubs the
    // store without an outbox.
    effect(() => {
      const pending = this.store.pendingOutbox?.() ?? [];
      if (pending.length > 0 && this.status() === 'LIVE' && !this.draining) {
        void this.drainOutbox();
      }
    });

    if (typeof window !== 'undefined') {
      const onOnline = (): void => {
        const session = this.sessions.session();
        if (session && this.status() === 'OFFLINE' && !this.booting) {
          void this.boot(session);
        }
      };
      window.addEventListener('online', onOnline);
      // The app-lifetime root service never needs this in production, but
      // per-test injector destruction must not leak listeners into the
      // shared test window.
      inject(DestroyRef).onDestroy(() => window.removeEventListener('online', onOnline));
    }
  }

  /**
   * Plan item 14 (adopt-server-state): true when the account already owns
   * server-side state — a checkpoint or any events — so the account card
   * must ask before letting this device's local save be overwritten.
   * Probed with the fresh token BEFORE the session is committed, so the
   * boot loop (and with it the auto-adopt path) never runs unconfirmed.
   */
  async serverHasState(token: string): Promise<boolean> {
    const remote = await this.api.getEvents(token, 0);
    return remote !== null && (remote.checkpoint !== null || remote.events.length > 0);
  }

  /**
   * Plan item 14: true when this device holds a persisted local save that
   * an unchecked adoption would destroy. The store owns the key; SyncService
   * already knows it through the shared StorageRepository.
   */
  hasLocalSave(): boolean {
    if (typeof localStorage === 'undefined') return false;
    try {
      return localStorage.getItem(Storage.STORAGE_KEY) !== null;
    } catch {
      return false; // storage errors: nothing provably saved
    }
  }

  private async boot(session: AccountSession): Promise<void> {
    console.log('[dbg] boot', session.token, 'booting=', this.booting);
    if (this.booting) return;
    this.booting = true;
    this.activeSession = session;
    this.closeSocket();
    this.status.set('SYNCING');
    try {
      const remote = await this.api.getEvents(session.token, this.lastSyncedSeq());
      if (!remote || this.sessions.session()?.token !== session.token) {
        // Unreachable, or signed out mid-flight: stay/become OFFLINE and
        // let the 'online' event or a later session change retry.
        if (this.sessions.session()) this.status.set('OFFLINE');
        return;
      }

      let seq = this.lastSyncedSeq();
      if (remote.checkpoint && remote.checkpoint.seq > seq) {
        const restored = Storage.deserialize(remote.checkpoint.stateJson);
        if (restored) {
          this.store.adoptRemoteState(restored);
          seq = remote.checkpoint.seq;
        }
      }
      for (const item of remote.events) {
        if (item.seq <= seq) continue; // already applied
        const event = fromWireEvent(item.event);
        if (event) {
          this.store.applyRemoteEvent(event);
          seq = item.seq;
        }
      }
      this.saveSyncedSeq(seq);

      const drained = await this.drainOutbox();
      if (drained === 'failed') {
        this.status.set('OFFLINE'); // entries survive for the next cycle
        return;
      }

      // Checkpoint upload — at most once per drain cycle. The seq is the
      // drain-updated one: acked pushes are covered by the checkpoint too.
      await this.api.putCheckpoint(session.token, this.lastSyncedSeq(), this.store.serializeState());

      this.status.set('LIVE');
      this.openSocket(session);
    } finally {
      this.booting = false;
    }
  }

  /** Returns 'failed' only when the server was unreachable/rejecting. */
  private async drainOutbox(): Promise<'ok' | 'failed'> {
    if (this.draining) return 'ok';
    const pending = this.store.pendingOutbox();
    if (pending.length === 0 || !this.activeSession) return 'ok';

    this.draining = true;
    try {
      const acks = await this.api.postEvents(
        this.activeSession.token,
        pending.map(entry => entry.envelope.event)
      );
      if (!acks) return 'failed';

      this.store.applyOutboxAcks(acks);
      const maxAcked = acks.reduce((max, ack) => Math.max(max, ack.seq), this.lastSyncedSeq());
      this.saveSyncedSeq(maxAcked);
      return 'ok';
    } finally {
      this.draining = false;
    }
  }

  private openSocket(session: AccountSession): void {
    this.closeSocket();
    this.reconnectAttempts = 0;
    const socket = this.wsFactory.create(`${this.api.baseUrl}/sync/ws?token=${encodeURIComponent(session.token)}`);
    this.socket = socket;

    socket.onmessage = (ev: { data: unknown }) => {
      try {
        const frame = JSON.parse(String(ev.data)) as { seq?: unknown; event?: unknown };
        const seq = typeof frame?.seq === 'number' ? frame.seq : null;
        const event = frame ? fromWireEvent(frame.event) : null;
        if (seq === null || !event) return; // malformed broadcast: ignore
        this.store.applyRemoteEvent(event); // never re-enters the outbox
        if (seq > this.lastSyncedSeq()) this.saveSyncedSeq(seq);
      } catch {
        // A broadcast we cannot parse must never break the loop.
      }
    };

    socket.onclose = (ev: { code: number }) => {
      this.socket = null;
      if (ev.code === 1008 || !this.sessions.session()) {
        this.teardown(); // auth rejected / signed out: stop for good
        return;
      }
      this.scheduleReconnect(session);
    };
  }

  private scheduleReconnect(session: AccountSession): void {
    if (this.retryTimer !== null || this.sessions.session()?.token !== session.token) return;
    const delay = Math.min(MAX_BACKOFF_MS, this.backoffMs * 2 ** this.reconnectAttempts);
    this.reconnectAttempts += 1;
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      if (this.sessions.session()?.token === session.token) void this.boot(session);
    }, delay);
  }

  /** Signed-out semantics: socket closed, timers cleared, OFFLINE. */
  private teardown(): void {
    this.closeSocket();
    this.activeSession = null;
    this.status.set('OFFLINE');
  }

  private closeSocket(): void {
    if (this.retryTimer !== null) {
      clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
    if (this.socket) {
      const socket = this.socket;
      this.socket = null;
      socket.onclose = null;
      socket.close();
    }
  }

  private loadSyncedSeq(): number {
    if (typeof localStorage === 'undefined') return 0;
    try {
      const raw = localStorage.getItem(SYNC_SEQ_KEY);
      return raw === null ? 0 : parseInt(raw, 10) || 0;
    } catch {
      return 0;
    }
  }

  private saveSyncedSeq(seq: number): void {
    this.lastSyncedSeq.set(seq);
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(SYNC_SEQ_KEY, String(seq));
    } catch {
      // Ignore storage errors — a lost checkpoint only re-fetches work.
    }
  }
}
