import { Injectable, inject, effect } from '@angular/core';
import { FriendsApiService } from './friends-api.service';
import { MonsterStoreService } from './services/monster-store.service';

/**
 * Phase 2 sync wiring: whenever the store flags a queued snapshot push
 * (boot after offline recovery, or a graduation) and this device has an
 * identity, push it. Failures are silent — the pending flag survives and
 * the push retries when connectivity returns (window online event) and at
 * every later sync point.
 */
@Injectable({ providedIn: 'root' })
export class SnapshotSyncService {
  constructor() {
    const store = inject(MonsterStoreService);
    const api = inject(FriendsApiService);

    const tryPush = (): void => {
      if (!store.snapshotPushPending()) return; // nothing queued
      const registration = api.loadRegistration();
      if (!registration) return; // unregistered: flag stays pending for later
      void api.pushSnapshot(registration.code, registration.deviceToken);
      // The API clears the pending flag only when the server acknowledges;
      // a failed push leaves it queued for the next sync point.
    };

    // Boot sync point + every later mutation that (re)flags the push.
    effect(tryPush);

    if (typeof window !== 'undefined') {
      window.addEventListener('online', tryPush);
    }
  }
}
