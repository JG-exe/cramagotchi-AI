import { Injectable, inject } from '@angular/core';
import { FriendsApiService } from './friends-api.service';
import { MonsterStoreService } from './services/monster-store.service';

/**
 * Phase 2 sync wiring: whenever the store flags a queued snapshot push
 * (boot after offline recovery, or a graduation) and this device has an
 * identity, push it. Failures are silent — the pending flag survives and
 * the push retries when connectivity returns (window online event) and at
 * every later sync point. Unimplemented: stubbed for the review gate.
 */
@Injectable({ providedIn: 'root' })
export class SnapshotSyncService {
  constructor() {
    const store = inject(MonsterStoreService);
    const api = inject(FriendsApiService);
    void store;
    void api;
    // TODO(phase-2): effect on store.snapshotPushPending() → if registered,
    // api.pushSnapshot(); window 'online' retry listener.
  }
}
