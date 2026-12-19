import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { SessionStoreService, SESSION_KEY, type AccountSession } from './session-store.service';

/**
 * TDD specs for the account session (phase 3 milestone 4, item 12).
 * Written FIRST.
 *
 * Contract under test:
 * - register/login call the auth endpoints and persist the session
 *   {token, userId, username} under SESSION_KEY; the signal mirrors it.
 * - A rejected or unreachable auth call is silent: no session, no persist.
 * - logout clears the session immediately and best-effort informs the
 *   server with the Bearer token.
 * - A persisted session is restored on a fresh service instance.
 */
describe('SessionStoreService', () => {
  /** fetch mock resolving with the given status/body (204/205/304: no body). */
  const fetchMock = (status: number, body: string) => {
    const spy = vi.spyOn(window, 'fetch');
    spy.mockReset();
    const response = status === 204 || status === 205 || status === 304
      ? new Response(null, { status })
      : new Response(body, { status });
    spy.mockResolvedValue(response);
    return spy;
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => vi.restoreAllMocks());

  it('starts signed out: null session, empty storage', () => {
    const store = TestBed.inject(SessionStoreService);
    expect(store.session()).toBeNull();
    expect(localStorage.getItem(SESSION_KEY)).toBeNull();
  });

  it('register posts credentials and persists the minted session', async () => {
    const fetchSpy = fetchMock(201, '{"token":"tok-1","userId":"u-1","username":"ada"}');
    const store = TestBed.inject(SessionStoreService);

    await expect(store.register('ada', 'lovelace')).resolves.toEqual({
      token: 'tok-1', userId: 'u-1', username: 'ada',
    });
    expect(store.session()).toEqual({ token: 'tok-1', userId: 'u-1', username: 'ada' });
    expect(JSON.parse(localStorage.getItem(SESSION_KEY)!))
      .toEqual({ token: 'tok-1', userId: 'u-1', username: 'ada' });

    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('http://localhost:8080/auth/register');
    expect(init?.method).toBe('POST');
    expect(JSON.parse(String(init?.body))).toEqual({ username: 'ada', password: 'lovelace' });
  });

  it('login posts credentials and persists the session', async () => {
    const fetchSpy = fetchMock(200, '{"token":"tok-2","userId":"u-2","username":"grace"}');
    const store = TestBed.inject(SessionStoreService);

    await expect(store.login('grace', 'hopper')).resolves.toEqual({
      token: 'tok-2', userId: 'u-2', username: 'grace',
    });
    expect(store.session()?.token).toBe('tok-2');
    expect(JSON.parse(localStorage.getItem(SESSION_KEY)!).username).toBe('grace');

    const [url] = fetchSpy.mock.calls[0];
    expect(url).toBe('http://localhost:8080/auth/login');
  });

  it('rejected login is silent: null result, nothing persisted', async () => {
    fetchMock(401, '{"error":"bad credentials"}');
    const store = TestBed.inject(SessionStoreService);

    await expect(store.login('grace', 'wrong')).resolves.toBeNull();
    expect(store.session()).toBeNull();
    expect(localStorage.getItem(SESSION_KEY)).toBeNull();
  });

  it('reports a rate-limited attempt as such, not as a dead server', async () => {
    fetchMock(429, '');
    const store = TestBed.inject(SessionStoreService);

    await expect(store.login('grace', 'hopper')).resolves.toBeNull();
    expect(store.lastAuthFailure()).toBe('rate-limited');
  });

  it('unreachable server is silent: null result, nothing persisted', async () => {
    const spy = vi.spyOn(window, 'fetch').mockReset();
    spy.mockRejectedValue(new TypeError('fetch failed'));
    const store = TestBed.inject(SessionStoreService);

    await expect(store.login('grace', 'hopper')).resolves.toBeNull();
    expect(store.session()).toBeNull();
    expect(localStorage.getItem(SESSION_KEY)).toBeNull();
  });

  it('logout clears the session immediately and sends the bearer token', async () => {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ token: 'tok-3', userId: 'u-3', username: 'linus' }));
    const fetchSpy = fetchMock(204, '');
    const store = TestBed.inject(SessionStoreService);
    expect(store.session()?.token).toBe('tok-3'); // restored from storage

    store.logout();

    expect(store.session()).toBeNull();
    expect(localStorage.getItem(SESSION_KEY)).toBeNull();
    await new Promise(r => setTimeout(r));
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('http://localhost:8080/auth/logout');
    expect(init?.method).toBe('POST');
    expect((init?.headers as Record<string, string>)['Authorization']).toBe('Bearer tok-3');
  });

  it('logout stays signed out even when the server is unreachable', () => {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ token: 'tok-4', userId: 'u-4', username: 'edsger' }));
    vi.spyOn(window, 'fetch').mockReset().mockRejectedValue(new TypeError('fetch failed'));
    const store = TestBed.inject(SessionStoreService);

    expect(() => store.logout()).not.toThrow();
    expect(store.session()).toBeNull();
    expect(localStorage.getItem(SESSION_KEY)).toBeNull();
  });

  it('a persisted session is restored on a fresh instance (page reload)', () => {
    const persisted: AccountSession = { token: 'tok-5', userId: 'u-5', username: 'ada' };
    localStorage.setItem(SESSION_KEY, JSON.stringify(persisted));

    const store = TestBed.inject(SessionStoreService);
    expect(store.session()).toEqual(persisted);
  });

  it('a corrupted persisted session is discarded, not thrown', () => {
    localStorage.setItem(SESSION_KEY, '{not json');
    const store = TestBed.inject(SessionStoreService);
    expect(store.session()).toBeNull();
  });
});
