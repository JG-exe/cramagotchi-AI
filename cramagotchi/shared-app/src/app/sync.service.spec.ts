import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import { SyncService } from './sync.service';
import { SyncApiService } from './sync-api.service';
import { WsFactoryService, type WsLike } from './ws-factory.service';
import { SessionStoreService, SESSION_KEY, type AccountSession } from './session-store.service';
import { MonsterStoreService } from './services/monster-store.service';

/**
 * TDD specs for the SyncService boot/drain/live loop (phase 3 milestone 4).
 * Written FIRST.
 *
 * Contract under test:
 * - Signed-out: ZERO fetch/WebSocket calls; status stays OFFLINE forever.
 * - Boot (signed in): OFFLINE → SYNCING → LIVE; catch-up applies remote
 *   events through the KMP SyncReducer and bumps lastSyncedSeq; a newer
 *   checkpoint is adopted (fresh device).
 * - Drain: pending outbox envelopes are POSTed; acks drop entries and bump
 *   lastSyncedSeq; a failed drain keeps the entries and drops to OFFLINE.
 * - Live: WebSocket broadcasts are applied and bump lastSyncedSeq without
 *   touching the outbox; close 1008 = signed-out semantics; other closes
 *   reconnect with backoff; window 'online' retries a failed boot.
 * - Checkpoint upload: once per successful catch-up+drain cycle.
 */
describe('SyncService', () => {
  const Storage = com.cramagotchi.storage.StorageRepository;
  const SYNC_SEQ_KEY = 'cramagotchi_sync_seq';

  const SESSION: AccountSession = { token: 'tok-1', userId: 'u-1', username: 'ada' };

  /** A plain {eventId, type, payload, clientTs} wire event the server returns. */
  const wireTaskAdded = (eventId: string, taskId: string) => ({
    eventId,
    type: 'TaskAdded',
    clientTs: 1700000000000,
    payload: {
      task: { id: taskId, title: 'Remote task', weight: 'SNACK', completed: false, createdAt: 1700000000000 },
    },
  });

  /** Minimal WebSocket stand-in; the WsFactory mock hands these out. */
  class FakeWs implements WsLike {
    static created: FakeWs[] = [];
    readonly url: string;
    onopen: (() => void) | null = null;
    onmessage: ((ev: { data: unknown }) => void) | null = null;
    onclose: ((ev: { code: number }) => void) | null = null;
    onerror: (() => void) | null = null;
    sent: string[] = [];
    closed = false;
    constructor(url: string) {
      this.url = url;
      FakeWs.created.push(this);
    }
    send(data: string): void { this.sent.push(data); }
    close(): void { this.closed = true; }
  }

  let api: {
    baseUrl: string;
    postEvents: ReturnType<typeof vi.fn>;
    getEvents: ReturnType<typeof vi.fn>;
    putCheckpoint: ReturnType<typeof vi.fn>;
  };

  /** Let every scheduled effect and async step settle. */
  const settle = async (): Promise<void> => {
    await new Promise(r => setTimeout(r));
    await new Promise(r => setTimeout(r));
  };

  /** Creates the mocks + provider overrides. Call BEFORE any TestBed.inject. */
  function setup(): void {
    FakeWs.created = [];
    api = {
      baseUrl: 'http://localhost:8080',
      postEvents: vi.fn(async () => []),
      getEvents: vi.fn(async () => ({ events: [], checkpoint: null })),
      putCheckpoint: vi.fn(async () => true),
    };
    TestBed.overrideProvider(SyncApiService, { useValue: api });
    TestBed.overrideProvider(WsFactoryService, {
      useValue: { create: (url: string): WsLike => new FakeWs(url) },
    });
  }

  const signedIn = (): void => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(SESSION));
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => vi.restoreAllMocks());

  it('signed-out: ZERO fetch/WebSocket calls and status stays OFFLINE', async () => {
    setup();
    const fetchSpy = vi.spyOn(window, 'fetch').mockReset().mockRejectedValue(new TypeError('offline'));

    const sync = TestBed.inject(SyncService);
    await settle();

    expect(sync.status()).toBe('OFFLINE');
    expect(api.getEvents).not.toHaveBeenCalled();
    expect(api.postEvents).not.toHaveBeenCalled();
    expect(api.putCheckpoint).not.toHaveBeenCalled();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(FakeWs.created.length).toBe(0);
  });

  it('a successful boot transitions OFFLINE → SYNCING → LIVE', async () => {
    signedIn();
    setup();
    let resolveGet!: (v: unknown) => void;
    api.getEvents.mockImplementation(() => new Promise(resolve => { resolveGet = resolve; }));

    const sync = TestBed.inject(SyncService);
    await settle();
    expect(sync.status()).toBe('SYNCING'); // mid-catch-up

    resolveGet({ events: [], checkpoint: null });
    await settle();
    expect(sync.status()).toBe('LIVE');
  });

  it('catch-up applies remote events through the SyncReducer and bumps lastSyncedSeq', async () => {
    signedIn();
    setup();
    api.getEvents.mockResolvedValue({
      events: [
        { seq: 4, event: wireTaskAdded('r-1', 'remote-task-1') },
        { seq: 5, event: wireTaskAdded('r-2', 'remote-task-2') },
      ],
      checkpoint: null,
    });

    const sync = TestBed.inject(SyncService);
    const store = TestBed.inject(MonsterStoreService);
    await settle();

    expect(sync.status()).toBe('LIVE');
    expect(store.tasks().map(t => t.id)).toEqual(['remote-task-1', 'remote-task-2']);
    expect(sync.lastSyncedSeq()).toBe(5);
    expect(localStorage.getItem(SYNC_SEQ_KEY)).toBe('5');
    // Remote application never queues outbox entries.
    expect(store.pendingOutbox().length).toBe(0);
    // A successful catch-up with nothing to send still uploads a checkpoint.
    expect(api.putCheckpoint).toHaveBeenCalledWith('tok-1', 5, expect.any(String));
  });

  it('checkpoint adoption on a fresh device replaces local state and advances the seq', async () => {
    signedIn();
    setup();
    const store = TestBed.inject(MonsterStoreService);
    store.addTask('Local-only task', 'SNACK'); // must be replaced by the checkpoint
    const localTaskId = store.tasks()[0].id;
    const checkpointState = JSON.stringify({
      tasks: [{ id: 'cloud-1', title: 'From checkpoint', weight: 'MEAL', completed: false, createdAt: 1.7e12 }],
      monster: { name: 'Rex', xp: 120, stage: 'SCHOLAR', status: 'IDLE', lastFedAt: 1.7e12 },
      exams: [],
      collection: [],
    });
    api.getEvents.mockResolvedValue({
      events: [{ seq: 10, event: wireTaskAdded('r-9', 'cloud-2') }],
      checkpoint: { seq: 9, stateJson: checkpointState },
    });

    const sync = TestBed.inject(SyncService);
    await settle();

    expect(sync.status()).toBe('LIVE');
    expect(sync.lastSyncedSeq()).toBe(10);
    const ids = store.tasks().map(t => t.id);
    expect(ids).not.toContain(localTaskId); // local pre-sync state was replaced
    expect(ids).toEqual(['cloud-1', 'cloud-2']);
    expect(localStorage.getItem(SYNC_SEQ_KEY)).toBe('10');
  });

  it('drain posts pending outbox envelopes; acks drop entries and bump the seq', async () => {
    signedIn();
    setup();
    const store = TestBed.inject(MonsterStoreService);
    store.addTask('Queued before boot', 'MEAL');
    const pendingEventId = store.pendingOutbox()[0].envelope.event.eventId;
    api.postEvents.mockResolvedValue([{ eventId: pendingEventId, seq: 8 }]);

    const sync = TestBed.inject(SyncService);
    await settle();

    expect(api.postEvents).toHaveBeenCalledTimes(1);
    const [, events] = api.postEvents.mock.calls[0] as [string, Array<{ eventId: string }>];
    expect(events.map(e => e.eventId)).toEqual([pendingEventId]);
    expect(store.pendingOutbox().length).toBe(0);
    expect(sync.lastSyncedSeq()).toBe(8);
    expect(sync.status()).toBe('LIVE');
    // Checkpoint upload happens once per successful cycle, after the drain.
    expect(api.putCheckpoint).toHaveBeenCalledWith('tok-1', 8, expect.any(String));
  });

  it('a failed drain keeps the entries and returns to OFFLINE', async () => {
    signedIn();
    setup();
    const store = TestBed.inject(MonsterStoreService);
    store.addTask('Undelivered', 'SNACK');
    api.postEvents.mockResolvedValue(null); // unreachable / rejected

    const sync = TestBed.inject(SyncService);
    await settle();

    expect(sync.status()).toBe('OFFLINE');
    expect(store.pendingOutbox().length).toBe(1);
    expect(api.putCheckpoint).not.toHaveBeenCalled();
  });

  it('local mutations while LIVE drain through the outbox', async () => {
    signedIn();
    setup();
    const store = TestBed.inject(MonsterStoreService);
    const sync = TestBed.inject(SyncService);
    await settle();
    expect(sync.status()).toBe('LIVE');

    api.postEvents.mockClear();
    api.postEvents.mockResolvedValue([]);
    store.addTask('Live mutation', 'SNACK');
    await settle();

    expect(api.postEvents).toHaveBeenCalledTimes(1);
    const [, events] = api.postEvents.mock.calls[0] as [string, Array<{ eventId: string }>];
    expect(events.length).toBe(1);
    // The local mutation itself stays in the outbox until its own ack.
    expect(store.pendingOutbox().length).toBe(1);
  });

  it('a WebSocket broadcast is applied, bumps lastSyncedSeq, and skips the outbox', async () => {
    signedIn();
    setup();
    const store = TestBed.inject(MonsterStoreService);
    const sync = TestBed.inject(SyncService);
    await settle();

    expect(FakeWs.created.length).toBe(1);
    expect(FakeWs.created[0].url).toBe('http://localhost:8080/sync/ws?token=tok-1');

    const ws = FakeWs.created[0];
    ws.onmessage!({ data: JSON.stringify({ seq: 12, event: wireTaskAdded('r-3', 'ws-task-1') }) });
    await settle(); // seq 12 is ahead of this device: it asks the log for the gap first

    expect(store.tasks().map(t => t.id)).toContain('ws-task-1');
    expect(sync.lastSyncedSeq()).toBe(12);
    expect(localStorage.getItem(SYNC_SEQ_KEY)).toBe('12');
    expect(store.pendingOutbox().length).toBe(0);
  });

  it('close 1008 means signed-out semantics: stop, OFFLINE, no reconnect', async () => {
    signedIn();
    setup();
    const sync = TestBed.inject(SyncService);
    await settle();

    FakeWs.created[0].onclose!({ code: 1008 });
    await settle();

    expect(sync.status()).toBe('OFFLINE');
    expect(FakeWs.created.length).toBe(1); // no reconnect attempt
  });

  it('a normal close reconnects with backoff and re-syncs', async () => {
    signedIn();
    setup();
    const sync = TestBed.inject(SyncService);
    sync.backoffMs = 5; // keep the test fast; production default is 1000
    await settle();
    expect(FakeWs.created.length).toBe(1);
    FakeWs.created[0].close(); // server dropped the socket
    FakeWs.created[0].onclose!({ code: 1006 });

    await vi.waitFor(() => expect(FakeWs.created.length).toBe(2)); // real 5 ms timer
    expect(sync.status()).toBe('LIVE');
  });

  it('sign-out tears the sync down: OFFLINE, socket closed', async () => {
    signedIn();
    setup();
    vi.spyOn(window, 'fetch').mockReset().mockResolvedValue(new Response(null, { status: 204 }));
    const sync = TestBed.inject(SyncService);
    const sessions = TestBed.inject(SessionStoreService);
    await settle();
    expect(sync.status()).toBe('LIVE');

    sessions.logout();
    await settle();

    expect(sync.status()).toBe('OFFLINE');
    expect(FakeWs.created[0].closed).toBe(true);
  });

  it("window 'online' retries a boot that failed while the server was unreachable", async () => {
    signedIn();
    setup();
    api.getEvents.mockImplementationOnce(async () => null); // server unreachable

    const sync = TestBed.inject(SyncService);
    await settle();
    expect(sync.status()).toBe('OFFLINE');

    api.getEvents.mockImplementation(async () => ({ events: [], checkpoint: null }));
    window.dispatchEvent(new Event('online'));
    await settle();

    expect(sync.status()).toBe('LIVE');
  });

  it('an unreachable server during boot returns to OFFLINE (no crash, entries kept)', async () => {
    signedIn();
    setup();
    const store = TestBed.inject(MonsterStoreService);
    store.addTask('Offline local', 'SNACK');
    api.getEvents.mockImplementation(async () => null);

    const sync = TestBed.inject(SyncService);
    await settle();

    expect(sync.status()).toBe('OFFLINE');
    expect(store.pendingOutbox().length).toBe(1);
  });

  it('the checkpoint upload serialises the current state', async () => {
    signedIn();
    setup();
    const store = TestBed.inject(MonsterStoreService);
    store.addTask('Checkpointed', 'MEAL');
    const pendingEventId = store.pendingOutbox()[0].envelope.event.eventId;
    api.postEvents.mockResolvedValue([{ eventId: pendingEventId, seq: 3 }]);

    TestBed.inject(SyncService);
    await settle();

    const [, seq, stateJson] = api.putCheckpoint.mock.calls[0] as [string, number, string];
    expect(seq).toBe(3);
    const parsed = Storage.deserialize(stateJson);
    expect(parsed).not.toBeNull();
    expect(parsed!.tasks.map(t => t.title)).toContain('Checkpointed');
  });

  // ── accounts sharing one device ──────────────────────────────────────

  describe('linking a device to an account', () => {
    const OTHER: AccountSession = { token: 'tok-2', userId: 'u-2', username: 'grace' };

    const cloudState = JSON.stringify({
      tasks: [{ id: 'cloud-1', title: 'From checkpoint', weight: 'MEAL', completed: false, createdAt: 1.7e12 }],
      monster: { name: 'Rex', xp: 120, stage: 'HATCHLING', status: 'IDLE', lastFedAt: 1.7e12 },
    });

    /** Server accepting every pushed event, numbering from `first`. */
    const ackFrom = (first: number): void => {
      api.postEvents.mockImplementation(async (_token: string, events: Array<{ eventId: string }>) =>
        events.map((e, i) => ({ eventId: e.eventId, seq: first + i })));
    };

    beforeEach(() => {
      setup();
      // Logout tells the server; nothing else here may reach the network.
      vi.spyOn(window, 'fetch').mockReset()
        .mockImplementation(async () => new Response(null, { status: 204 }));
    });

    it('a different account catches up from 0, not from the previous account\'s seq', async () => {
      signedIn();
      localStorage.setItem(SYNC_SEQ_KEY, '42');
      TestBed.inject(SyncService);
      const sessions = TestBed.inject(SessionStoreService);
      await settle();
      expect(api.getEvents).toHaveBeenLastCalledWith('tok-1', 42);

      sessions.logout();
      await settle();
      sessions.commitSession(OTHER);
      await settle();

      expect(api.getEvents).toHaveBeenLastCalledWith('tok-2', 0);
    });

    it('the same account signing back in resumes from its own seq', async () => {
      signedIn();
      localStorage.setItem(SYNC_SEQ_KEY, '42');
      TestBed.inject(SyncService);
      const sessions = TestBed.inject(SessionStoreService);
      await settle();

      sessions.logout();
      await settle();
      sessions.commitSession({ ...SESSION, token: 'tok-1b' });
      await settle();

      expect(api.getEvents).toHaveBeenLastCalledWith('tok-1b', 42);
    });

    it('adopting an account that only has events replaces the local save and drops its queue', async () => {
      const store = TestBed.inject(MonsterStoreService);
      store.addTask('Local-only task', 'MEAL');
      store.completeTask(store.tasks()[0].id);
      expect(store.monster().xp).toBeGreaterThan(0);
      api.getEvents.mockResolvedValue({
        events: [{ seq: 1, event: wireTaskAdded('r-1', 'cloud-1') }],
        checkpoint: null,
      });
      ackFrom(2);

      const sync = TestBed.inject(SyncService);
      TestBed.inject(SessionStoreService).commitSession(SESSION);
      await settle();

      expect(sync.status()).toBe('LIVE');
      expect(store.tasks().map(t => t.id)).toEqual(['cloud-1']);
      expect(store.monster().xp).toBe(0);
      expect(store.pendingOutbox().length).toBe(0);
      expect(api.postEvents).not.toHaveBeenCalled(); // local history never reaches the account
    });

    it('adopting a checkpoint does not push the replaced save\'s queue into the account', async () => {
      const store = TestBed.inject(MonsterStoreService);
      store.addTask('Local-only task', 'SNACK');
      api.getEvents.mockResolvedValue({ events: [], checkpoint: { seq: 9, stateJson: cloudState } });
      ackFrom(10);

      TestBed.inject(SyncService);
      TestBed.inject(SessionStoreService).commitSession(SESSION);
      await settle();

      expect(store.tasks().map(t => t.id)).toEqual(['cloud-1']);
      expect(store.pendingOutbox().length).toBe(0);
      expect(api.postEvents).not.toHaveBeenCalled();
    });

    it('a fresh device adopts a baseline checkpoint stored at seq 0', async () => {
      const store = TestBed.inject(MonsterStoreService);
      api.getEvents.mockResolvedValue({ events: [], checkpoint: { seq: 0, stateJson: cloudState } });

      TestBed.inject(SyncService);
      TestBed.inject(SessionStoreService).commitSession(SESSION);
      await settle();

      expect(store.tasks().map(t => t.id)).toEqual(['cloud-1']);
      expect(store.monster().name).toBe('Rex');
    });

    it('an already linked device keeps and pushes its offline work on restart', async () => {
      TestBed.inject(SyncService);
      TestBed.inject(SessionStoreService).commitSession(SESSION);
      await settle(); // linked to an empty account, seq 0

      // Restart without a server: work is queued locally.
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({});
      setup();
      api.getEvents.mockResolvedValue(null);
      const sync = TestBed.inject(SyncService);
      const store = TestBed.inject(MonsterStoreService);
      await settle();
      store.addTask('Written on the train', 'SNACK');
      const offlineId = store.tasks()[0].id;

      // Back online: another device has been busy too.
      api.getEvents.mockResolvedValue({
        events: [{ seq: 1, event: wireTaskAdded('r-1', 'remote-1') }],
        checkpoint: { seq: 0, stateJson: cloudState },
      });
      ackFrom(2);
      window.dispatchEvent(new Event('online'));
      await settle();

      expect(sync.status()).toBe('LIVE');
      expect(store.tasks().map(t => t.id).sort()).toEqual([offlineId, 'remote-1'].sort());
      expect(api.postEvents).toHaveBeenCalledTimes(1);
      expect(store.pendingOutbox().length).toBe(0);
    });

    it('a linked device replays events over a newer checkpoint, keeping its offline work', async () => {
      TestBed.inject(SyncService);
      TestBed.inject(SessionStoreService).commitSession(SESSION);
      const store = TestBed.inject(MonsterStoreService);
      await settle();

      // Offline edit, then a reconnect after another device checkpointed at 1.
      api.postEvents.mockResolvedValue(null);
      store.addTask('Written on the train', 'SNACK');
      await settle();
      const offlineId = store.tasks()[0].id;
      api.getEvents.mockResolvedValue({
        events: [{ seq: 1, event: wireTaskAdded('r-1', 'remote-1') }],
        checkpoint: { seq: 1, stateJson: cloudState },
      });
      ackFrom(2);
      api.putCheckpoint.mockClear();
      window.dispatchEvent(new Event('online')); // the failed push left it OFFLINE
      await settle();

      expect(store.tasks().map(t => t.id).sort()).toEqual([offlineId, 'remote-1'].sort());
      // The checkpoint this device uploads must contain its own work too.
      const [, seq, stateJson] = api.putCheckpoint.mock.calls[0] as [string, number, string];
      expect(seq).toBe(2);
      expect(Storage.deserialize(stateJson)!.tasks.map(t => t.id)).toContain(offlineId);
    });

    it('an unreadable checkpoint leaves the local save alone instead of linking', async () => {
      const store = TestBed.inject(MonsterStoreService);
      store.addTask('Local-only task', 'SNACK');
      const localId = store.tasks()[0].id;
      api.getEvents.mockResolvedValue({ events: [], checkpoint: { seq: 9, stateJson: '{"broken":true}' } });

      const sync = TestBed.inject(SyncService);
      TestBed.inject(SessionStoreService).commitSession(SESSION);
      await settle();

      expect(sync.status()).toBe('OFFLINE');
      expect(store.tasks().map(t => t.id)).toEqual([localId]);
      expect(api.postEvents).not.toHaveBeenCalled();
      expect(api.putCheckpoint).not.toHaveBeenCalled();
    });

    it('serverHasState reports null when the server cannot be asked', async () => {
      api.getEvents.mockResolvedValue(null);
      await expect(TestBed.inject(SyncService).serverHasState('tok-1')).resolves.toBeNull();
    });
  });

  it('never writes the session token to the console', async () => {
    const spies = (['log', 'info', 'warn', 'error', 'debug'] as const)
      .map(level => vi.spyOn(console, level).mockImplementation(() => undefined));
    signedIn();
    setup();
    TestBed.inject(SyncService);
    await settle();

    expect(JSON.stringify(spies.flatMap(s => s.mock.calls))).not.toContain(SESSION.token);
  });
});
