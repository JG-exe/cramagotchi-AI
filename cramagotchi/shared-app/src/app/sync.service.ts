import { DestroyRef, Injectable, inject, effect, signal, untracked } from '@angular/core';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import { SyncApiService, type CatchUp } from './sync-api.service';
import { SessionStoreService, type AccountSession } from './session-store.service';
import { WsFactoryService, type WsLike } from './ws-factory.service';
import { MonsterStoreService } from './services/monster-store.service';
import { fromWireEvent } from './sync-protocol';
import { readItem, writeItem } from './shared/browser-storage';

const Storage = com.cramagotchi.storage.StorageRepository;

/** localStorage key for the last server-acked sequence number. */
export const SYNC_SEQ_KEY = 'cramagotchi_sync_seq';

/** localStorage key for the userId this device's save and seq belong to. */
export const SYNC_OWNER_KEY = 'cramagotchi_sync_owner';

export type SyncStatus = 'OFFLINE' | 'SYNCING' | 'LIVE';

/** Reconnect ceiling: backoff doubles per attempt but never past this. */
const MAX_BACKOFF_MS = 30_000;

/**
 * The sync client loop (phase 3 milestone 4, docs/PHASE3-ACCOUNTS-SYNC.md).
 * Armed once at bootstrap (app.config); everything is inert while signed
 * out — ZERO network calls, status OFFLINE.
 *
 * Cycle per session (and per reconnect):
 *   1. catch-up: GET /sync/events?since=<lastSyncedSeq>, apply each event
 *      through the KMP SyncReducer, persist lastSyncedSeq. The first cycle
 *      for an account links the device: it starts from seq 0 and, when the
 *      account already has progress, replaces the local save with it. An
 *      empty account gets the whole local save first, in one piece. A
 *      linked device never adopts checkpoints: the log covers its gap, and
 *      adopting would drop its own unsent work. The one exception is an
 *      account that another device has overridden since;
 *   2. push: POST the pending outbox envelopes;
 *   3. checkpoint upload: PUT the serialized state (once per cycle);
 *   4. live: open the WebSocket. The server greets it with the log's head
 *      and then broadcasts every new event.
 *
 * Two rules keep devices identical:
 *   - lastSyncedSeq only moves past events this device has applied. Any sign
 *     of a gap (greeting, broadcast or ack further ahead than the next seq)
 *     is filled from the log first.
 *   - An event still in the outbox is already applied here. Meeting it in the
 *     log acknowledges it; it is never applied a second time.
 *
 * Any failure goes OFFLINE and retries with backoff until sign-out.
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
  private readonly destroyRef = inject(DestroyRef);

  private socket: WsLike | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private reconnectAttempts = 0;
  private booting = false;
  private pushing = false;

  constructor() {
    // Session lifecycle: sign-in boots the loop, sign-out tears it down.
    effect(() => {
      const session = this.sessions.session();
      // Untracked: the loop reads its own signals (lastSyncedSeq, outbox),
      // and tracking them would restart it on every synced event.
      untracked(() => {
        if (session) void this.boot(session);
        else this.teardown();
      });
    });

    // Local mutations while LIVE keep flowing through the outbox. The
    // optional call tolerates the App-level test mock, which stubs the
    // store without an outbox.
    effect(() => {
      const pending = this.store.pendingOutbox?.() ?? [];
      if (pending.length > 0 && this.status() === 'LIVE') {
        untracked(() => void this.pushWhileLive());
      }
    });

    if (typeof window !== 'undefined') {
      const onOnline = (): void => {
        const session = this.sessions.session();
        if (session && this.status() === 'OFFLINE') {
          this.reconnectAttempts = 0;
          void this.boot(session);
        }
      };
      window.addEventListener('online', onOnline);
      this.destroyRef.onDestroy(() => window.removeEventListener('online', onOnline));
    }
    // The app never destroys this service, but every test does: a leftover
    // retry would write into the storage of whichever test runs next.
    this.destroyRef.onDestroy(() => this.closeSocket());
  }

  /**
   * Plan item 14 (adopt-server-state): true when the account already owns
   * server-side state — a checkpoint or any events — so the account card
   * must ask before letting this device's local save be overwritten.
   * Probed with the fresh token BEFORE the session is committed, so the
   * boot loop (and with it the auto-adopt path) never runs unconfirmed.
   * Null when the server could not be asked: callers must not read that as
   * "no state", since signing in would then replace the save unconfirmed.
   */
  async serverHasState(token: string): Promise<boolean | null> {
    const remote = await this.api.getEvents(token, 0);
    return remote && (remote.checkpoint !== null || remote.events.length > 0);
  }

  /**
   * Plan item 14: true when this device holds a persisted local save that
   * an unchecked adoption would destroy. The store owns the key; SyncService
   * already knows it through the shared StorageRepository.
   */
  hasLocalSave(): boolean {
    return readItem(Storage.STORAGE_KEY) !== null;
  }

  /**
   * Overwrites the account with this device's save and links the device to
   * it. Call before committing the session. False when the server failed us;
   * the local save is untouched either way.
   */
  async replaceAccountState(session: AccountSession): Promise<boolean> {
    const seq = await this.uploadSave(stateJson => this.api.replaceState(session.token, stateJson));
    if (seq === null) return false;
    this.saveSyncedSeq(seq);
    this.saveOwner(session.userId);
    return true;
  }

  /**
   * Sends the whole save through `send`, which resolves to its seq or null.
   * On success the events queued so far are dropped, the save contains them;
   * anything added during the upload stays queued.
   */
  private async uploadSave(send: (stateJson: string) => Promise<number | null>): Promise<number | null> {
    const included = this.store.pendingOutbox().map(entry => entry.envelope.event.eventId);
    const seq = await send(this.store.serializeState());
    if (seq !== null) this.store.applyOutboxAcks(included.map(eventId => ({ eventId, seq })));
    return seq;
  }

  /** One connection attempt; schedules the next one when it fails. */
  private async boot(session: AccountSession): Promise<void> {
    if (this.booting) return;
    this.booting = true;
    this.closeSocket();
    this.status.set('SYNCING');
    let connected = false;
    try {
      connected = await this.connect(session);
    } finally {
      this.booting = false;
    }

    if (this.isCurrent(session)) {
      if (!connected) this.connectionLost(session);
      return;
    }
    // Signed out or switched accounts mid-flight: serve the new session.
    const next = this.sessions.session();
    if (next) void this.boot(next);
    else this.teardown();
  }

  /** Catch up, push, checkpoint, go live. False when any step failed. */
  private async connect(session: AccountSession): Promise<boolean> {
    const linking = !this.isLinkedTo(session.userId);
    const remote = await this.api.getEvents(session.token, linking ? 0 : this.lastSyncedSeq());
    if (!remote || !this.isCurrent(session)) return false;

    if (linking) {
      if (remote.checkpoint || remote.events.length > 0) {
        const restored = remote.checkpoint && Storage.deserialize(remote.checkpoint.stateJson);
        // Unreadable: never trade the local save for it.
        if (remote.checkpoint && !restored) return false;
        this.store.adoptRemoteState(restored ?? null);
      } else {
        // Progress from before sync existed has no events, so an account
        // with only part of the history must never be visible to others.
        const uploaded = await this.uploadSave(async stateJson =>
          await this.api.putCheckpoint(session.token, 0, stateJson) ? 0 : null);
        if (uploaded === null || !this.isCurrent(session)) return false;
      }
      this.saveSyncedSeq(remote.checkpoint?.seq ?? 0);
    } else if (!this.adoptOverride(remote)) {
      return false;
    }
    for (const item of remote.events) this.applyLogged(item.seq, item.event);
    this.saveOwner(session.userId);

    if (!await this.push(session)) return false;

    await this.api.putCheckpoint(session.token, this.lastSyncedSeq(), this.store.serializeState());
    if (!this.isCurrent(session)) return false;

    this.status.set('LIVE');
    this.openSocket(session);
    return true;
  }

  /**
   * When the account was overridden after this device last synced, its save
   * and queue describe deleted data: take the new state. False when that
   * state is unreadable.
   */
  private adoptOverride(remote: CatchUp): boolean {
    if ((remote.replacedSeq ?? 0) <= this.lastSyncedSeq()) return true;
    const restored = remote.checkpoint && Storage.deserialize(remote.checkpoint.stateJson);
    if (!remote.checkpoint || !restored) return false;
    this.store.adoptRemoteState(restored);
    this.saveSyncedSeq(remote.checkpoint.seq);
    return true;
  }

  private isCurrent(session: AccountSession): boolean {
    return this.sessions.session()?.token === session.token;
  }

  /** Apply one event of the server log, unless this device already has it. */
  private applyLogged(seq: number, raw: unknown): void {
    if (seq <= this.lastSyncedSeq()) return;
    const eventId = (raw as { eventId?: unknown } | null)?.eventId;
    if (this.store.pendingOutbox().some(e => e.envelope.event.eventId === eventId)) {
      this.store.applyOutboxAcks([{ eventId: eventId as string, seq }]);
    } else {
      const event = fromWireEvent(raw);
      if (event) this.store.applyRemoteEvent(event);
    }
    this.saveSyncedSeq(seq);
  }

  /** Fetch and apply everything after lastSyncedSeq. False when unreachable. */
  private async catchUp(session: AccountSession): Promise<boolean> {
    const remote = await this.api.getEvents(session.token, this.lastSyncedSeq());
    if (!remote || !this.isCurrent(session) || !this.adoptOverride(remote)) return false;
    for (const item of remote.events) this.applyLogged(item.seq, item.event);
    return true;
  }

  /** Send the outbox until it is empty. False when the server failed us. */
  private async push(session: AccountSession): Promise<boolean> {
    if (this.pushing) return true;
    this.pushing = true;
    try {
      for (;;) {
        const pending = this.store.pendingOutbox();
        if (pending.length === 0) return true;
        const acks = await this.api.postEvents(session.token, pending.map(entry => entry.envelope.event));
        if (!acks || !this.isCurrent(session)) return false;

        const last = this.lastSyncedSeq();
        const ahead = acks.map(a => a.seq).filter(seq => seq > last).sort((a, b) => a - b);
        // Someone else's events sit in between: take the log's order.
        if (ahead.some((seq, i) => seq !== last + 1 + i) && !await this.catchUp(session)) return false;

        this.store.applyOutboxAcks(acks);
        this.saveSyncedSeq(Math.max(this.lastSyncedSeq(), ...ahead));

        const acked = new Set(acks.map(a => a.eventId));
        if (!pending.some(e => acked.has(e.envelope.event.eventId))) return true; // no progress
      }
    } finally {
      this.pushing = false;
    }
  }

  private async pushWhileLive(): Promise<void> {
    const session = this.sessions.session();
    if (session && !await this.push(session)) this.connectionLost(session);
  }

  private openSocket(session: AccountSession): void {
    this.closeSocket();
    const socket = this.wsFactory.create(`${this.api.baseUrl}/sync/ws?token=${encodeURIComponent(session.token)}`);
    this.socket = socket;

    socket.onmessage = (ev: { data: unknown }) => {
      this.reconnectAttempts = 0; // only now is the connection proven to work
      try {
        void this.receive(session, JSON.parse(String(ev.data)));
      } catch {
        // A frame we cannot parse must never break the loop.
      }
    };

    socket.onclose = (ev: { code: number }) => {
      this.socket = null;
      if (ev.code === 1008 || !this.sessions.session()) {
        this.teardown(); // auth rejected / signed out: stop for good
        return;
      }
      this.connectionLost(session);
    };
  }

  /** One server frame: the {head} greeting or a {seq, event} broadcast. */
  private async receive(
    session: AccountSession,
    frame: { head?: unknown; seq?: unknown; event?: unknown } | null
  ): Promise<void> {
    if (typeof frame?.head === 'number') {
      if (frame.head > this.lastSyncedSeq() && !await this.catchUp(session)) this.connectionLost(session);
      return;
    }
    if (typeof frame?.seq !== 'number' || !frame.event) return; // malformed: ignore
    if (frame.seq > this.lastSyncedSeq() + 1 && !await this.catchUp(session)) {
      this.connectionLost(session);
      return;
    }
    this.applyLogged(frame.seq, frame.event);
  }

  /** The server failed or vanished: OFFLINE, and try again later. */
  private connectionLost(session: AccountSession): void {
    if (this.booting || !this.isCurrent(session)) return; // boot() handles its own outcome
    this.closeSocket();
    this.status.set('OFFLINE');
    this.scheduleReconnect(session);
  }

  private scheduleReconnect(session: AccountSession): void {
    if (this.destroyRef.destroyed) return;
    const delay = Math.min(MAX_BACKOFF_MS, this.backoffMs * 2 ** this.reconnectAttempts);
    this.reconnectAttempts += 1;
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      if (this.isCurrent(session)) void this.boot(session);
    }, delay);
  }

  /** Signed-out semantics: socket closed, timers cleared, OFFLINE. */
  private teardown(): void {
    this.closeSocket();
    this.reconnectAttempts = 0;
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
      socket.onmessage = null;
      socket.close();
    }
  }

  /**
   * True when the local save and seq already belong to this account. A seq
   * without an owner predates the owner key, so it is the current account's.
   */
  private isLinkedTo(userId: string): boolean {
    const owner = readItem(SYNC_OWNER_KEY);
    return owner === null ? this.lastSyncedSeq() > 0 : owner === userId;
  }

  private saveOwner(userId: string): void {
    writeItem(SYNC_OWNER_KEY, userId);
  }

  private loadSyncedSeq(): number {
    return parseInt(readItem(SYNC_SEQ_KEY) ?? '', 10) || 0;
  }

  private saveSyncedSeq(seq: number): void {
    this.lastSyncedSeq.set(seq);
    writeItem(SYNC_SEQ_KEY, String(seq));
  }
}
