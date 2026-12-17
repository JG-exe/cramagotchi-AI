import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import { SyncService } from './sync.service';
import { SyncApiService } from './sync-api.service';
import { WsFactoryService, type WsLike } from './ws-factory.service';
import { SessionStoreService, SESSION_KEY, type AccountSession } from './session-store.service';
import { MonsterStoreService } from './services/monster-store.service';
import { toWireEnvelope } from './sync-protocol';

/**
 * Sync under bad timing and bad networks. Runs the real SyncService and store
 * against a small in-memory server that keeps a real event log, so the specs
 * state outcomes ("nothing is lost"), not call sequences.
 *
 * WebSocket contract: right after a socket joins the fan-out the server sends
 * {head: <highest seq in the log>}. A client that is behind it missed
 * something while connecting. (Server side: SyncWsTest.)
 */
const Storage = com.cramagotchi.storage.StorageRepository;
const SESSION: AccountSession = { token: 'tok-1', userId: 'u-1', username: 'ada' };

type WireEvent = { eventId: string; type: string; payload: Record<string, unknown>; clientTs: number };

class FakeSocket implements WsLike {
  onopen: (() => void) | null = null;
  onmessage: ((ev: { data: unknown }) => void) | null = null;
  onclose: ((ev: { code: number }) => void) | null = null;
  onerror: (() => void) | null = null;
  send(): void { /* the client pushes over HTTP */ }
  close(): void { this.onclose = null; this.onmessage = null; }
  receive(frame: unknown): void { this.onmessage?.({ data: JSON.stringify(frame) }); }
}

class FakeServer {
  readonly log: WireEvent[] = [];
  readonly sockets: FakeSocket[] = [];
  readonly joined = new Set<FakeSocket>();
  /** HTTP requests fail while true. */
  down = false;
  /** Sockets are refused (closed without opening) while true. */
  refuseSockets = false;
  /** Runs once, just before the next socket joins the fan-out. */
  beforeJoin: (() => void) | null = null;
  /** Runs once, right after the next catch-up response was computed. */
  afterCatchUp: (() => void) | null = null;
  /** Checkpoints that claim a seq whose events they do not contain. */
  readonly badCheckpoints: string[] = [];

  readonly api = {
    baseUrl: 'http://localhost:8080',
    getEvents: vi.fn(async (_token: string, since: number) => {
      if (this.down) return null;
      const events = this.log.map((event, i) => ({ seq: i + 1, event })).filter(e => e.seq > since);
      this.afterCatchUp?.();
      this.afterCatchUp = null;
      return { events, checkpoint: null };
    }),
    postEvents: vi.fn(async (_token: string, events: Parameters<typeof toWireEnvelope>[0][]) => {
      if (this.down) return null;
      return events.map(event => {
        const known = this.log.findIndex(e => e.eventId === event.eventId);
        const seq = known >= 0 ? known + 1 : this.append(toWireEnvelope(event));
        return { eventId: event.eventId, seq };
      });
    }),
    putCheckpoint: vi.fn(async (_token: string, seq: number, stateJson: string) => {
      if (this.down) return false;
      const ids = Storage.deserialize(stateJson)!.tasks.map(t => t.id);
      for (const event of this.log.slice(0, seq)) {
        const id = (event.payload['task'] as { id: string } | undefined)?.id;
        if (event.type === 'TaskAdded' && !ids.includes(id!)) {
          this.badCheckpoints.push(`checkpoint at seq ${seq} lacks ${id}`);
        }
      }
      return true;
    }),
  };

  /** Store an event and broadcast it. Returns its seq. */
  append(event: WireEvent): number {
    const seq = this.store(event);
    for (const socket of this.joined) socket.receive({ seq, event });
    return seq;
  }

  /** Store an event whose broadcast never arrives. Returns its seq. */
  store(event: WireEvent): number {
    return this.log.push(event);
  }

  connect(): WsLike {
    const socket = new FakeSocket();
    this.sockets.push(socket);
    setTimeout(() => {
      if (this.refuseSockets) {
        socket.onclose?.({ code: 1006 });
        return;
      }
      socket.onopen?.();
      setTimeout(() => {
        this.beforeJoin?.();
        this.beforeJoin = null;
        this.joined.add(socket);
        socket.receive({ head: this.log.length });
      });
    });
    return socket;
  }

  /** Cut the current connection the way a dead server would. */
  drop(): void {
    const socket = this.sockets[this.sockets.length - 1];
    this.joined.delete(socket);
    socket.onclose?.({ code: 1006 });
  }
}

const taskAdded = (id: string): WireEvent => ({
  eventId: `ev-${id}`,
  type: 'TaskAdded',
  clientTs: 1.7e12,
  payload: { task: { id, title: id, weight: 'SNACK', completed: false, createdAt: 1.7e12 } },
});

const taskCompleted = (id: string): WireEvent => ({
  eventId: `done-${id}`,
  type: 'TaskCompleted',
  clientTs: 1.7e12,
  payload: { taskId: id, awardedXp: 10, completedAt: 1.7e12 },
});

describe('sync reliability', () => {
  let server: FakeServer;

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem(SESSION_KEY, JSON.stringify(SESSION));
    const own = server = new FakeServer(); // a leaked client must not reach the next test's server
    TestBed.configureTestingModule({});
    TestBed.overrideProvider(SyncApiService, { useValue: server.api });
    TestBed.overrideProvider(WsFactoryService, { useValue: { create: () => own.connect() } });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  function boot(): { sync: SyncService; store: MonsterStoreService; ids: () => string[] } {
    const sync = TestBed.inject(SyncService);
    const store = TestBed.inject(MonsterStoreService);
    return { sync, store, ids: () => store.tasks().map(t => t.id) };
  }

  /** Boot and wait until the socket receives broadcasts. */
  async function bootLive() {
    const device = boot();
    await vi.waitFor(() => expect(server.joined.size).toBe(1));
    expect(device.sync.status()).toBe('LIVE');
    device.sync.backoffMs = 1;
    return device;
  }

  // ── no event is ever skipped ─────────────────────────────────────────

  describe('missed events', () => {
    it('picks up an event stored after catch-up but before the socket joined', async () => {
      server.beforeJoin = () => server.store(taskAdded('in-between'));

      const { ids } = await bootLive();

      await vi.waitFor(() => expect(ids()).toContain('in-between'));
    });

    it('fetches the gap when a broadcast skips a seq, and applies it in order', async () => {
      const { store } = await bootLive();

      server.store(taskAdded('lost'));         // broadcast never arrived
      server.append(taskCompleted('lost'));    // meaningless without the one before

      await vi.waitFor(() => expect(store.tasks().find(t => t.id === 'lost')?.completed).toBe(true));
      expect(store.monster().xp).toBe(10);
    });

    it('an ack for its own push does not hide an event from another device', async () => {
      const { store, ids } = await bootLive();

      server.store(taskAdded('lost'));
      store.addTask('Mine', 'SNACK'); // acked with a higher seq
      await vi.waitFor(() => expect(store.pendingOutbox().length).toBe(0));
      server.drop();

      await vi.waitFor(() => expect(ids()).toContain('lost'));
    });

    it('a late echo of its own add does not bring a deleted task back', async () => {
      const { store, ids } = await bootLive();
      server.api.postEvents.mockImplementationOnce(async (_token, events) => {
        store.deleteTask(store.tasks()[0].id); // while the push is in flight
        return events.map(e => ({ eventId: e.eventId, seq: server.append(toWireEnvelope(e)) }));
      });

      store.addTask('Short-lived', 'SNACK');

      await vi.waitFor(() => expect(server.log.map(e => e.type)).toEqual(['TaskAdded', 'TaskDeleted']));
      await vi.waitFor(() => expect(store.pendingOutbox().length).toBe(0));
      expect(ids()).toEqual([]);
    });

    it('never uploads a checkpoint that lacks events it claims to cover', async () => {
      const { store } = boot();
      store.addTask('Queued before boot', 'SNACK');
      // Another device writes between this device's catch-up and its push.
      server.afterCatchUp = () => server.store(taskAdded('interleaved'));

      await vi.waitFor(() => expect(server.api.putCheckpoint).toHaveBeenCalled());

      expect(server.badCheckpoints).toEqual([]);
    });
  });

  // ── reconnecting ─────────────────────────────────────────────────────

  describe('reconnecting', () => {
    it('recovers by itself when the server was down at boot', async () => {
      server.down = true;
      const { sync, ids } = boot();
      sync.backoffMs = 1;
      await vi.waitFor(() => expect(sync.status()).toBe('OFFLINE'));
      await vi.waitFor(() => expect(server.api.getEvents).toHaveBeenCalled());

      server.store(taskAdded('meanwhile'));
      server.down = false; // no browser 'online' event: our network never dropped

      await vi.waitFor(() => expect(sync.status()).toBe('LIVE'));
      expect(ids()).toContain('meanwhile');
    });

    it('recovers from a server restart that outlasts the first retry', async () => {
      const { sync } = await bootLive();
      server.api.getEvents.mockClear();
      server.down = true;
      server.drop();
      await vi.waitFor(() => expect(server.api.getEvents).toHaveBeenCalled());

      server.down = false;

      await vi.waitFor(() => expect(sync.status()).toBe('LIVE'));
      await vi.waitFor(() => expect(server.joined.size).toBe(1));
    });

    it('does not claim to be LIVE while the connection is gone', async () => {
      const { sync } = await bootLive();
      sync.backoffMs = 60_000;

      server.drop();

      expect(sync.status()).not.toBe('LIVE');
    });

    it('retries a push that failed while LIVE', async () => {
      const { store } = await bootLive();
      server.api.postEvents.mockResolvedValueOnce(null as never);

      store.addTask('Hiccup', 'SNACK');

      await vi.waitFor(() => expect(server.log.map(e => e.type)).toEqual(['TaskAdded']));
      await vi.waitFor(() => expect(store.pendingOutbox().length).toBe(0));
    });

    it('keeps one connection open while events flow in both directions', async () => {
      const { store, ids } = await bootLive();

      server.append(taskAdded('remote-1'));
      await new Promise(r => setTimeout(r, 20));
      store.addTask('Mine', 'SNACK');
      await vi.waitFor(() => expect(store.pendingOutbox().length).toBe(0));
      server.append(taskAdded('remote-2'));
      await vi.waitFor(() => expect(ids()).toContain('remote-2'));
      await new Promise(r => setTimeout(r, 50));

      expect(server.sockets.length).toBe(1);
    });

    it('backs off while the server stays down', async () => {
      vi.useFakeTimers();
      server.down = true;
      boot();

      await vi.advanceTimersByTimeAsync(60_000);

      // 1 s doubling to a 30 s ceiling is about 6 retries a minute.
      const calls = server.api.getEvents.mock.calls.length;
      expect(calls).toBeGreaterThan(3);
      expect(calls).toBeLessThan(12);
    });

    it('backs off when HTTP works but every socket is refused', async () => {
      vi.useFakeTimers();
      server.refuseSockets = true;
      boot();

      await vi.advanceTimersByTimeAsync(60_000);

      expect(server.sockets.length).toBeGreaterThan(3);
      expect(server.sockets.length).toBeLessThan(12);
    });

    it('stops retrying after sign-out', async () => {
      vi.spyOn(window, 'fetch').mockResolvedValue(new Response(null, { status: 204 }));
      vi.useFakeTimers();
      server.down = true;
      const { sync } = boot();
      await vi.advanceTimersByTimeAsync(100);

      TestBed.inject(SessionStoreService).logout();
      await vi.advanceTimersByTimeAsync(100);
      server.api.getEvents.mockClear();
      await vi.advanceTimersByTimeAsync(60_000);

      expect(server.api.getEvents).not.toHaveBeenCalled();
      expect(sync.status()).toBe('OFFLINE');
    });
  });
});
