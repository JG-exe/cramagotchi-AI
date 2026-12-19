import { Injectable } from '@angular/core';

/**
 * The slice of the WebSocket surface the sync loop actually uses — browser
 * WebSocket satisfies it structurally. An interface (not the DOM type) so
 * the tests can hand out fakes without touching the network.
 */
export interface WsLike {
  onopen: (() => void) | null;
  onmessage: ((ev: { data: unknown }) => void) | null;
  onclose: ((ev: { code: number }) => void) | null;
  onerror: (() => void) | null;
  send(data: string): void;
  close(): void;
}

/**
 * Creates the live-sync socket (milestone 4). Injected indirection so the
 * tests stub the factory instead of depending on real sockets: browsers
 * cannot set headers on a WebSocket, so the caller builds the URL with the
 * session token as the query parameter (close code 1008 = auth rejected).
 */
@Injectable({ providedIn: 'root' })
export class WsFactoryService {
  create(url: string): WsLike {
    // http → ws, https → wss: older WebViews refuse http(s) here.
    return new WebSocket(url.replace(/^http/, 'ws')) as unknown as WsLike;
  }
}
