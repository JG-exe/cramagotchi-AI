import { TestBed } from '@angular/core/testing';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import { MonsterStoreService } from './services/monster-store.service';
import { FriendsApiService, REGISTRATION_KEY } from './friends-api.service';

/**
 * Web transport specs for the snapshot API (phase 2, docs/PHASE2-BACKEND.md).
 * The service executes KMP-built request specs with fetch and defers every
 * bit of parsing/caching to the KMP module; failures are silent.
 *
 * fetch is mocked per test; status/body pairs mirror the reviewed server
 * contract (POST 201, PUT snapshot 204/401/404, GET 200/404, friends 200).
 */
describe('FriendsApiService', () => {
  const Storage = com.cramagotchi.storage.StorageRepository;

  /** Save with one MEAL queued; the monster graduates on next completion. */
  const almostGraduated = JSON.stringify({
    tasks: [
      { id: 'task-1', title: 'Capstone', weight: 'MEAL', completed: false, createdAt: 1.7e12 },
    ],
    monster: { name: 'Munch', xp: 295, stage: 'EGG', status: 'IDLE', lastFedAt: 1.7e12, hue: 180 },
    exams: [],
    collection: [],
  });

  /** Legacy save the constructor graduates on load → a pending push. */
  const legacyStuckAtMax = JSON.stringify({
    tasks: [],
    monster: { name: 'Munch', xp: 340, stage: 'GRADUATED_BEAST', status: 'IDLE', lastFedAt: 1.7e12 },
    exams: [],
    collection: [],
  });

  let service: FriendsApiService;
  let store: MonsterStoreService;

  /** fetch mock resolving with the given status/body (or rejecting). */
  const fetchMock = (status: number, body: string) => {
    const spy = vi.spyOn(window, 'fetch');
    spy.mockReset();
    // 204/205/304 forbid a body per the fetch spec.
    const response = status === 204 || status === 205 || status === 304
      ? new Response(null, { status })
      : new Response(body, { status });
    spy.mockResolvedValue(response);
    return spy;
  };

  const freshStores = () => {
    store = TestBed.inject(MonsterStoreService);
    service = TestBed.inject(FriendsApiService);
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => vi.restoreAllMocks());

  // ── registration ─────────────────────────────────────────

  it('register persists and returns the minted identity', async () => {
    freshStores();
    fetchMock(201, '{"code":"ABCD123","deviceToken":"tok-1"}');

    await expect(service.register()).resolves.toEqual({ code: 'ABCD123', deviceToken: 'tok-1' });
    expect(JSON.parse(localStorage.getItem(REGISTRATION_KEY)!))
      .toEqual({ code: 'ABCD123', deviceToken: 'tok-1' });
  });

  it('register silently returns null on server failure and persists nothing', async () => {
    freshStores();
    fetchMock(500, 'oops');

    await expect(service.register()).resolves.toBeNull();
    expect(localStorage.getItem(REGISTRATION_KEY)).toBeNull();
  });

  it('loadRegistration reads a persisted identity; none before registering', () => {
    freshStores();
    expect(service.loadRegistration()).toBeNull();

    localStorage.setItem(REGISTRATION_KEY, '{"code":"ABCD123","deviceToken":"tok-1"}');
    expect(service.loadRegistration()).toEqual({ code: 'ABCD123', deviceToken: 'tok-1' });
  });

  // ── snapshot push ────────────────────────────────────────

  it('pushSnapshot sends the built snapshot and clears the pending flag on 204', async () => {
    localStorage.setItem(Storage.STORAGE_KEY, legacyStuckAtMax);
    freshStores();
    expect(store.snapshotPushPending()).toBe(true);

    fetchMock(204, '');

    await expect(service.pushSnapshot('ABCD123', 'tok-1')).resolves.toBe(true);
    expect(store.snapshotPushPending()).toBe(false);

    const [url, init] = vi.mocked(window.fetch).mock.calls.at(-1)!;
    expect(url).toContain('/players/ABCD123');
    expect(init?.method).toBe('PUT');
    expect(init?.headers).toEqual(expect.objectContaining({ 'X-Device-Token': 'tok-1' }));
    expect(String(init?.body)).toContain('"displayName"');
  });

  it('pushSnapshot survives a network failure with the pending flag intact', async () => {
    localStorage.setItem(Storage.STORAGE_KEY, legacyStuckAtMax);
    freshStores();

    vi.spyOn(window, 'fetch').mockRejectedValue(new TypeError('offline'));

    await expect(service.pushSnapshot('ABCD123', 'tok-1')).resolves.toBe(false);
    expect(store.snapshotPushPending()).toBe(true);
  });

  // ── friend fetch (offline-first) ─────────────────────────

  const samWire = JSON.stringify({
    code: 'WXYZ789', displayName: 'Sam', currentStage: 'EGG', currentHue: 42,
    collection: [], updatedAt: 1.7e12,
  });

  it('fetchFriend parses a 200 response and caches it', async () => {
    freshStores();
    fetchMock(200, samWire);

    await expect(service.fetchFriend('WXYZ789')).resolves.toEqual(
      expect.objectContaining({ displayName: 'Sam' })
    );

    // A second service instance reads the same cached entry offline.
    vi.spyOn(window, 'fetch').mockRejectedValue(new TypeError('offline'));
    freshStores();
    await expect(service.fetchFriend('WXYZ789')).resolves.toEqual(
      expect.objectContaining({ displayName: 'Sam' })
    );
  });

  it('fetchFriend falls back to the cache when the server is unreachable', async () => {
    freshStores();
    fetchMock(200, samWire);
    await service.fetchFriend('WXYZ789');

    vi.spyOn(window, 'fetch').mockRejectedValue(new TypeError('offline'));
    await expect(service.fetchFriend('WXYZ789')).resolves.toEqual(
      expect.objectContaining({ displayName: 'Sam' })
    );
  });

  it('fetchFriend returns null silently when offline with an empty cache', async () => {
    freshStores();
    vi.spyOn(window, 'fetch').mockRejectedValue(new TypeError('offline'));

    await expect(service.fetchFriend('WXYZ789')).resolves.toBeNull();
  });

  // ── friend links ─────────────────────────────────────────

  it('addFriend returns true on 200 and false on 404', async () => {
    freshStores();
    fetchMock(200, '');
    await expect(service.addFriend('ABCD123', 'tok-1', 'WXYZ789')).resolves.toBe(true);

    fetchMock(404, '');
    await expect(service.addFriend('ABCD123', 'tok-1', 'ZZZZZZ')).resolves.toBe(false);
  });

  // ── availability (GET /health) ───────────────────────────

  describe('isAvailable', () => {
    it('is true when the sync server reports ok', async () => {
      freshStores();
      const spy = fetchMock(200, '{"status":"ok"}');

      await expect(service.isAvailable()).resolves.toBe(true);
      expect(String(spy.mock.calls[0][0])).toBe(service.baseUrl + '/health');
    });

    it('is false when the server cannot be reached', async () => {
      freshStores();
      vi.spyOn(window, 'fetch').mockReset().mockRejectedValue(new TypeError('offline'));

      await expect(service.isAvailable()).resolves.toBe(false);
    });

    // The host in front of the server can answer while the server is down.
    it.each([
      ['a 404 from the host', 404, '{"error":"not found"}'],
      ['a 502 from the proxy', 502, '<html>Bad gateway</html>'],
      ['a 200 page that is not the sync server', 200, '<html>Welcome</html>'],
    ])('is false for %s', async (_what, status, body) => {
      freshStores();
      fetchMock(status, body);

      await expect(service.isAvailable()).resolves.toBe(false);
    });

    it('gives up on a server that never answers', async () => {
      freshStores();
      vi.useFakeTimers();
      try {
        vi.spyOn(window, 'fetch').mockReset().mockImplementation(() => new Promise(() => {}));
        let result: boolean | undefined;
        void service.isAvailable().then(r => { result = r; }, () => {});

        await vi.advanceTimersByTimeAsync(5_000);
        expect(result).toBe(false);
      } finally {
        vi.useRealTimers();
      }
    });
  });
});
