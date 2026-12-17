import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideAppInitializer, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { SnapshotSyncService } from './snapshot-sync.service';
import { SyncService } from './sync.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // Phase 2 sync: instantiating the service arms its push effect and the
    // window 'online' retry for the whole app lifetime.
    // Phase 3 (milestone 4): the account sync loop (catch-up, outbox drain,
    // live WebSocket) — inert until a session is signed in.
    provideAppInitializer(() => {
      inject(SnapshotSyncService);
      inject(SyncService);
    }),
  ],
};
