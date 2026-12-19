import { TestBed } from '@angular/core/testing';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import { MonsterStoreService } from './services/monster-store.service';

/**
 * Snapshot push-trigger specs (phase 2, docs/PHASE2-BACKEND.md —
 * "Sync points are boot and monster graduation").
 *
 * Contract: the store flags a snapshot push (snapshotPushPending) exactly
 * when the gallery has grown past everything already pushed — on boot when
 * offline recovery retired a monster, and after any mutation that graduates
 * the active monster. Ordinary task/exam mutations never queue a push, and
 * an acknowledged push does not re-queue until the gallery grows again.
 */
describe('Collection snapshot push triggers', () => {
  const Storage = com.cramagotchi.storage.StorageRepository;

  /** Save with one MEAL queued and the monster one task away from graduating. */
  const almostGraduated = JSON.stringify({
    tasks: [
      {
        id: 'task-1',
        title: 'Capstone',
        weight: 'MEAL',
        completed: false,
        createdAt: 1.7e12,
      },
    ],
    monster: {
      name: 'Munch',
      xp: 295,
      stage: 'EGG',
      status: 'IDLE',
      lastFedAt: 1.7e12,
      hue: 180,
    },
    exams: [],
    collection: [],
  });

  /** Legacy save stuck at the max stage — the constructor graduates it on load. */
  const legacyStuckAtMax = JSON.stringify({
    tasks: [],
    monster: {
      name: 'Munch',
      xp: 340,
      stage: 'GRADUATED_BEAST',
      status: 'IDLE',
      lastFedAt: 1.7e12,
    },
    exams: [],
    collection: [],
  });

  beforeEach(() => localStorage.clear());

  it('queues a snapshot push on boot when offline recovery graduates a monster', () => {
    localStorage.setItem(Storage.STORAGE_KEY, legacyStuckAtMax);

    const store = TestBed.inject(MonsterStoreService);

    // The constructor reconciled the save: the beast retired, the gallery
    // grew 0 → 1, so a push must already be queued.
    expect(store.collection().length).toBe(1);
    expect(store.snapshotPushPending()).toBe(true);
  });

  it('queues a snapshot push when completing a task that graduates the monster', () => {
    localStorage.setItem(Storage.STORAGE_KEY, almostGraduated);
    const store = TestBed.inject(MonsterStoreService);
    expect(store.snapshotPushPending()).toBe(false); // nothing pushed yet

    // One MEAL completion from xp 295 always crosses 300 (min award 21).
    store.completeTask('task-1');

    expect(store.collection().length).toBe(1);
    expect(store.snapshotPushPending()).toBe(true);
  });

  it('does not queue a push for ordinary mutations', () => {
    // Fresh save: a completion earns XP but never reaches 300, so the
    // gallery never grows and no push may queue.
    const store = TestBed.inject(MonsterStoreService);

    store.addTask('A snack for later', 'SNACK');
    store.addExam('Math', '2030-01-01');
    expect(store.snapshotPushPending()).toBe(false);

    // Completing without graduating grows XP but not the gallery.
    store.addTask('Low-stakes meal', 'MEAL');
    store.completeTask('task-2');
    expect(store.collection().length).toBe(0);
    expect(store.snapshotPushPending()).toBe(false);
  });

  it('clears the pending push on ack and stays clear without new growth', () => {
    localStorage.setItem(Storage.STORAGE_KEY, legacyStuckAtMax);
    const store = TestBed.inject(MonsterStoreService);
    expect(store.snapshotPushPending()).toBe(true);

    store.markSnapshotPushed();
    expect(store.snapshotPushPending()).toBe(false);

    // A subsequent ordinary mutation does not re-queue — the acked baseline
    // still covers the gallery until it grows again.
    store.addTask('Another snack', 'SNACK');
    expect(store.snapshotPushPending()).toBe(false);
  });
});
