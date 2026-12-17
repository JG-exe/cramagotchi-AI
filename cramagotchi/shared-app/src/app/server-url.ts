import { InjectionToken, isDevMode } from '@angular/core';

/** The sync server for a development or a production build. */
export function serverUrlFor(devMode: boolean): string {
  return devMode ? 'http://localhost:8080' : 'https://cramagotchi-api.arch-box.net';
}

/** Base URL of the sync server, shared by every service that talks to it. */
export const SERVER_URL = new InjectionToken<string>('SERVER_URL', {
  providedIn: 'root',
  factory: () => serverUrlFor(isDevMode()),
});
