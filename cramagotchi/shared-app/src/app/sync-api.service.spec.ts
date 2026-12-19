import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import { SyncApiService } from './sync-api.service';
import checkpointContract from '../../../contract/sync-checkpoint.json';

/**
 * TDD specs for the sync HTTP transport (phase 3 milestone 4).
 * Written FIRST — mirrors the FriendsApiService style: plain fetch, every
 * failure silent (null/false), never throws.
 *
 * Wire contract (server side, docs/PHASE3-ACCOUNTS-SYNC.md):
 * - POST /sync/events  → body: JSON array of {eventId, type, payload, clientTs};
 *   200 with an in-order array of {eventId, seq} acks.
 * - GET  /sync/events?since=<seq> → 200 {events: [{seq, event}...], checkpoint}.
 * - PUT  /sync/checkpoint → body {seq, stateJson}; 204. On the wire stateJson
 *   is a JSON OBJECT (the server rejects a string); callers of this service
 *   pass and receive the serialized string. The shared fixture
 *   contract/sync-checkpoint.json is also replayed by the server's tests.
 */
describe('SyncApiService', () => {
  const Sync = com.cramagotchi.sync;

  /** fetch mock resolving with the given status/body (204: no body). */
  const fetchMock = (status: number, body: string) => {
    const spy = vi.spyOn(window, 'fetch');
    spy.mockReset();
    const response = status === 204 || status === 205 || status === 304
      ? new Response(null, { status })
      : new Response(body, { status });
    spy.mockResolvedValue(response);
    return spy;
  };

  /** A KMP MonsterRenamed event to push over the wire. */
  const renamed = new Sync.MonsterRenamed('ev-1', 1700000000000, 'Rex');

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => vi.restoreAllMocks());

  it('postEvents sends envelopes as {eventId, type, payload, clientTs} with bearer auth', async () => {
    const fetchSpy = fetchMock(200, '[{"eventId":"ev-1","seq":42}]');
    const api = TestBed.inject(SyncApiService);

    await expect(api.postEvents('tok-1', [renamed])).resolves.toEqual([
      { eventId: 'ev-1', seq: 42 },
    ]);

    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('http://localhost:8080/sync/events');
    expect(init?.method).toBe('POST');
    expect((init?.headers as Record<string, string>)['Authorization']).toBe('Bearer tok-1');
    const body = JSON.parse(String(init?.body));
    expect(body).toEqual([{
      eventId: 'ev-1',
      type: 'MonsterRenamed',
      payload: { name: 'Rex' },
      clientTs: 1700000000000,
    }]);
  });

  it('postEvents is silent on server failure: null', async () => {
    fetchMock(401, '');
    const api = TestBed.inject(SyncApiService);
    await expect(api.postEvents('tok-1', [renamed])).resolves.toBeNull();
  });

  it('postEvents is silent on unreachable server: null', async () => {
    vi.spyOn(window, 'fetch').mockReset().mockRejectedValue(new TypeError('fetch failed'));
    const api = TestBed.inject(SyncApiService);
    await expect(api.postEvents('tok-1', [renamed])).resolves.toBeNull();
  });

  it('getEvents requests since=<seq> and returns events + checkpoint', async () => {
    const fetchSpy = fetchMock(200, JSON.stringify({
      events: [
        { seq: 7, event: { eventId: 'r-1', type: 'MonsterRenamed', clientTs: 1, payload: { name: 'Rex' } } },
      ],
      checkpoint: { seq: 9, stateJson: { tasks: [], monster: { name: 'Rex' } } },
    }));
    const api = TestBed.inject(SyncApiService);

    await expect(api.getEvents('tok-1', 3)).resolves.toEqual({
      events: [
        { seq: 7, event: { eventId: 'r-1', type: 'MonsterRenamed', clientTs: 1, payload: { name: 'Rex' } } },
      ],
      checkpoint: { seq: 9, stateJson: '{"tasks":[],"monster":{"name":"Rex"}}' },
    });

    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('http://localhost:8080/sync/events?since=3');
    expect(init?.method).toBe('GET');
    expect((init?.headers as Record<string, string>)['Authorization']).toBe('Bearer tok-1');
  });

  it('getEvents is silent on failure: null', async () => {
    fetchMock(500, 'boom');
    const api = TestBed.inject(SyncApiService);
    await expect(api.getEvents('tok-1', 0)).resolves.toBeNull();
  });

  it('getEvents tolerates a null checkpoint', async () => {
    fetchMock(200, '{"events": [], "checkpoint": null}');
    const api = TestBed.inject(SyncApiService);
    await expect(api.getEvents('tok-1', 5)).resolves.toEqual({ events: [], checkpoint: null });
  });

  it('putCheckpoint PUTs {seq, stateJson} and returns true on 204', async () => {
    const fetchSpy = fetchMock(204, '');
    const api = TestBed.inject(SyncApiService);

    await expect(api.putCheckpoint('tok-1', 11, '{"tasks":[]}')).resolves.toBe(true);

    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('http://localhost:8080/sync/checkpoint');
    expect(init?.method).toBe('PUT');
    expect((init?.headers as Record<string, string>)['Authorization']).toBe('Bearer tok-1');
    expect(JSON.parse(String(init?.body))).toEqual({ seq: 11, stateJson: { tasks: [] } });
  });

  it('putCheckpoint sends exactly the checkpoint body the server contract accepts', async () => {
    const fetchSpy = fetchMock(204, '');
    const api = TestBed.inject(SyncApiService);

    await api.putCheckpoint('tok-1', checkpointContract.seq, JSON.stringify(checkpointContract.stateJson));

    expect(JSON.parse(String(fetchSpy.mock.calls[0][1]?.body))).toEqual(checkpointContract);
  });

  it('getEvents hands back a server checkpoint the engine can restore', async () => {
    fetchMock(200, JSON.stringify({ events: [], checkpoint: checkpointContract }));
    const api = TestBed.inject(SyncApiService);

    const checkpoint = (await api.getEvents('tok-1', 0))?.checkpoint;

    expect(checkpoint?.seq).toBe(11);
    const restored = com.cramagotchi.storage.StorageRepository.deserialize(checkpoint!.stateJson);
    expect(restored?.monster.name).toBe('Rex');
    expect(restored?.tasks.map(t => t.id)).toEqual(['task-contract-1']);
  });

  it('replaceState PUTs the save as an object and returns the override seq', async () => {
    const fetchSpy = fetchMock(200, '{"seq":43}');
    const api = TestBed.inject(SyncApiService);

    await expect(api.replaceState('tok-1', '{"monster":{"xp":5}}')).resolves.toBe(43);

    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('http://localhost:8080/sync/state');
    expect(init?.method).toBe('PUT');
    expect((init?.headers as Record<string, string>)['Authorization']).toBe('Bearer tok-1');
    expect(JSON.parse(String(init?.body))).toEqual({ stateJson: { monster: { xp: 5 } } });
  });

  it.each([[401, ''], [500, ''], [200, '<html>']])(
    'replaceState is silent on failure (%s %s): null', async (status, body) => {
      fetchMock(status, body);
      await expect(TestBed.inject(SyncApiService).replaceState('tok-1', '{}')).resolves.toBeNull();
    });

  it('getEvents reports when the account was overridden', async () => {
    fetchMock(200, '{"events":[],"checkpoint":null,"replacedSeq":43}');
    const result = await TestBed.inject(SyncApiService).getEvents('tok-1', 2);
    expect(result?.replacedSeq).toBe(43);
  });

  it('putCheckpoint is silent on failure: false', async () => {
    fetchMock(409, '');
    const api = TestBed.inject(SyncApiService);
    await expect(api.putCheckpoint('tok-1', 11, '{}')).resolves.toBe(false);
  });
});
