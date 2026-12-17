import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { SERVER_URL, serverUrlFor } from './server-url';
import { FriendsApiService } from './friends-api.service';
import { SessionStoreService } from './session-store.service';
import { SyncApiService } from './sync-api.service';
import { WsFactoryService } from './ws-factory.service';

/** One server address for the whole app: local in development, live in a build. */
describe('server address', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.unstubAllGlobals());

  it('is the local server in development', () => {
    expect(serverUrlFor(true)).toBe('http://localhost:8080');
  });

  it('is the live HTTPS server in a production build', () => {
    expect(serverUrlFor(false)).toBe('https://cramagotchi-api.arch-box.net');
  });

  it('is used by every service that talks to the server', () => {
    TestBed.configureTestingModule({ providers: [{ provide: SERVER_URL, useValue: 'https://sync.test' }] });

    for (const service of [FriendsApiService, SessionStoreService, SyncApiService]) {
      expect(TestBed.inject<{ baseUrl: string }>(service).baseUrl, service.name).toBe('https://sync.test');
    }
  });

  it.each([
    ['https://sync.test/sync/ws?token=t', 'wss://sync.test/sync/ws?token=t'],
    ['http://localhost:8080/sync/ws', 'ws://localhost:8080/sync/ws'],
  ])('opens the live socket for %s with a ws scheme (older WebViews refuse http)', (url, expected) => {
    const opened: string[] = [];
    vi.stubGlobal('WebSocket', class { constructor(u: string) { opened.push(u); } });

    TestBed.inject(WsFactoryService).create(url);

    expect(opened).toEqual([expected]);
  });
});
