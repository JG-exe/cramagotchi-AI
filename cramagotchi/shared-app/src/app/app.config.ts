import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideAppInitializer, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { SnapshotSyncService } from './snapshot-sync.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // Phase 2 sync: instantiating the service arms its push effect and the
    // window 'online' retry for the whole app lifetime.
    provideAppInitializer(() => {
      inject(SnapshotSyncService);
    }),
  ],
};
