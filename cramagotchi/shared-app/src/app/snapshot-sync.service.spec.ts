import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import { SnapshotSyncService } from './snapshot-sync.service';
import { FriendsApiService, REGISTRATION_KEY } from './friends-api.service';
import { MonsterStoreService } from './services/monster-store.service';

/**
 * TDD Test Suite for the snapshot sync wiring (phase 2, docs/PHASE2-BACKEND.md
 * — "Sync points are boot and monster graduation").
 * Written FIRST — must be reviewed before implementation.
 *
 * Contract under test:
 * - When the store flags a pending push AND the device is registered, the
 *   service pushes the snapshot through the API.
 * - An unregistered device never pushes; the flag stays pending so a later
 *   registration can still flush it.
 * - A failed push is silent: the pending flag survives for the next sync
 *   point (the API owns flag-clearing on success only).
 */
describe('SnapshotSyncService', () => {
  const Storage = com.cramagotchi.storage.StorageRepository;

  /** Legacy save the store constructor graduates on load → pending push. */
  const legacyStuckAtMax = JSON.stringify({
    tasks: [],
    monster: { name: 'Munch', xp: 340, stage: 'GRADUATED_BEAST', status: 'IDLE', lastFedAt: 1.7e12 },
    exams: [],
    collection: [],
  });

  let api: {
    loadRegistration: ReturnType<typeof vi.fn>;
    register: ReturnType<typeof vi.fn>;
    addFriend: ReturnType<typeof vi.fn>;
    fetchFriend: ReturnType<typeof vi.fn>;
    pushSnapshot: ReturnType<typeof vi.fn>;
  };

  /** Creates the api mock and overrides the provider — call BEFORE any
   *  TestBed.inject, or the override lands after instantiation. */
  function setup() {
    api = {
      loadRegistration: vi.fn(() => null),
      register: vi.fn(async () => null),
      addFriend: vi.fn(async () => false),
      fetchFriend: vi.fn(async () => null),
      pushSnapshot: vi.fn(async () => false),
    };
    TestBed.overrideProvider(FriendsApiService, { useValue: api });
  }

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('pushes when a push is pending and the device is registered', async () => {
    localStorage.setItem(Storage.STORAGE_KEY, legacyStuckAtMax);
    localStorage.setItem(REGISTRATION_KEY, JSON.stringify({ code: 'MYCODE1', deviceToken: 'tok-me' }));
    setup();
    api.loadRegistration.mockReturnValue({ code: 'MYCODE1', deviceToken: 'tok-me' });
    api.pushSnapshot.mockResolvedValue(true);

    const store = TestBed.inject(MonsterStoreService);
    TestBed.inject(SnapshotSyncService);

    // Wait a microtask for the effect/queue.
    await new Promise(r => setTimeout(r));
    expect(api.pushSnapshot).toHaveBeenCalledWith('MYCODE1', 'tok-me');
    void store;
  });

  it('never pushes on an unregistered device and leaves the flag pending', async () => {
    localStorage.setItem(Storage.STORAGE_KEY, legacyStuckAtMax);
    // No REGISTRATION_KEY — the device has no identity.

    setup();
    const store = TestBed.inject(MonsterStoreService);
    TestBed.inject(SnapshotSyncService);

    await new Promise(r => setTimeout(r));
    expect(api.pushSnapshot).not.toHaveBeenCalled();
    expect(store.snapshotPushPending()).toBe(true);
  });

  it('keeps the pending flag after a failed push', async () => {
    localStorage.setItem(Storage.STORAGE_KEY, legacyStuckAtMax);
    localStorage.setItem(REGISTRATION_KEY, JSON.stringify({ code: 'MYCODE1', deviceToken: 'tok-me' }));
    setup();
    api.loadRegistration.mockReturnValue({ code: 'MYCODE1', deviceToken: 'tok-me' });
    api.pushSnapshot.mockResolvedValue(false); // server rejected / offline

    const store = TestBed.inject(MonsterStoreService);
    TestBed.inject(SnapshotSyncService);

    await new Promise(r => setTimeout(r));
    expect(api.pushSnapshot).toHaveBeenCalledTimes(1);
    expect(store.snapshotPushPending()).toBe(true);
  });
});
