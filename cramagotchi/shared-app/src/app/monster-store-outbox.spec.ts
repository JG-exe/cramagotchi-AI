import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import { MonsterStoreService } from './services/monster-store.service';

/**
 * TDD specs for the MonsterStore outbox (phase 3 milestone 4).
 * Written FIRST.
 *
 * Contract under test:
 * - Every USER-INITIATED mutation appends the matching SyncEvent to an
 *   outbox persisted through the KMP SyncOutboxCodec under
 *   'cramagotchi_sync_outbox' — it survives a restart.
 * - Drain acks remove entries by eventId (order preserved).
 * - Remote events applied through the store NEVER enter the outbox.
 */
describe('MonsterStoreService outbox', () => {
  const Sync = com.cramagotchi.sync;
  const Model = com.cramagotchi.model;
  const Storage = com.cramagotchi.storage.StorageRepository;
  const OUTBOX_KEY = 'cramagotchi_sync_outbox';

  /** Event type names of the persisted outbox, in order ('TaskAdded', ...). */
  const persistedTypes = (): string[] => {
    const raw = localStorage.getItem(OUTBOX_KEY);
    if (!raw) return [];
    return (JSON.parse(raw) as Array<{ envelope: { event: { type: string } } }>)
      .map(e => e.envelope.event.type.replace('com.cramagotchi.sync.', ''));
  };

  const persistedIds = (): string[] => {
    const raw = localStorage.getItem(OUTBOX_KEY);
    if (!raw) return [];
    return (JSON.parse(raw) as Array<{ envelope: { event: { eventId: string } } }>)
      .map(e => e.envelope.event.eventId);
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('addTask appends a TaskAdded carrying the engine-created task', () => {
    const store = TestBed.inject(MonsterStoreService);

    store.addTask('Read chapter 4', 'MEAL', 'History', 45);

    const outbox = store.pendingOutbox();
    expect(outbox.length).toBe(1);
    const event = outbox[0].envelope.event as unknown as { eventId: string; clientTs: number; task: { title: string; id: string } };
    expect(persistedTypes()).toEqual(['TaskAdded']);
    expect(event.task.title).toBe('Read chapter 4');
    expect(event.task.id).toBe(store.tasks()[0].id);
    expect(event.eventId).toMatch(/^[0-9a-f-]{36}$/i); // uuid
    expect(event.clientTs).toBeGreaterThan(0);
  });

  it('updateTask appends TaskEdited', () => {
    const store = TestBed.inject(MonsterStoreService);
    store.addTask('Draft', 'SNACK');
    const id = store.tasks()[0].id;
    persistedTypes(); // clear observation baseline

    store.updateTask(id, 'Final essay', 'MEAL', 'Writing', 60);

    expect(persistedTypes()).toEqual(['TaskAdded', 'TaskEdited']);
    const edit = store.pendingOutbox()[1].envelope.event as unknown as { task: { title: string; estimatedMinutes: number | null } };
    expect(edit.task.title).toBe('Final essay');
    expect(edit.task.estimatedMinutes).toBe(60);
  });

  it('completeTaskWithTime appends TaskCompleted with the awarded XP and completedAt', () => {
    const store = TestBed.inject(MonsterStoreService);
    store.addTask('Study', 'MEAL');
    const id = store.tasks()[0].id;
    persistedTypes();

    store.completeTaskWithTime(id, 30);

    expect(persistedTypes()).toEqual(['TaskAdded', 'TaskCompleted']);
    const completed = store.tasks().find(t => t.id === id)!;
    expect(completed.completed).toBe(true);
    const event = store.pendingOutbox()[1].envelope.event as unknown as {
      taskId: string; awardedXp: number; completedAt: number;
    };
    expect(event.taskId).toBe(id);
    expect(event.awardedXp).toBe(completed.awardedXp);
    expect(event.completedAt).toBe(completed.completedAt);
  });

  it('deleteTask appends TaskDeleted', () => {
    const store = TestBed.inject(MonsterStoreService);
    store.addTask('Doomed', 'SNACK');
    const id = store.tasks()[0].id;
    persistedTypes();

    store.deleteTask(id);

    expect(persistedTypes()).toEqual(['TaskAdded', 'TaskDeleted']);
    const event = store.pendingOutbox()[1].envelope.event as unknown as { taskId: string };
    expect(event.taskId).toBe(id);
  });

  it('exam mutations append ExamAdded / ExamEdited / ExamDeleted', () => {
    const store = TestBed.inject(MonsterStoreService);

    store.addExam('Mathematics', '2030-06-01', 'EXAM', '09:00');
    expect(persistedTypes()).toEqual(['ExamAdded']);
    const id = store.exams()[0].id;
    const added = store.pendingOutbox()[0].envelope.event as unknown as { exam: { dateIso: string; kind: { name: string } } };
    expect(added.exam.dateIso).toBe('2030-06-01');
    expect(added.exam.kind.name).toBe('EXAM');

    store.updateExam(id, 'Physics', '2030-07-01', 'DEADLINE', null);
    expect(persistedTypes()).toEqual(['ExamAdded', 'ExamEdited']);
    const edited = store.pendingOutbox()[1].envelope.event as unknown as { exam: { id: string; dateIso: string } };
    expect(edited.exam.id).toBe(id);
    expect(edited.exam.dateIso).toBe('2030-07-01');

    store.removeExam(id);
    expect(persistedTypes()).toEqual(['ExamAdded', 'ExamEdited', 'ExamDeleted']);
    const deleted = store.pendingOutbox()[2].envelope.event as unknown as { examId: string };
    expect(deleted.examId).toBe(id);
  });

  it('finishExam appends ExamDeleted', () => {
    const store = TestBed.inject(MonsterStoreService);
    store.addExam('History', '2030-06-01');
    const id = store.exams()[0].id;
    persistedTypes();

    store.finishExam(id);

    expect(persistedTypes()).toEqual(['ExamAdded', 'ExamDeleted']);
  });

  it('renameMonster renames the monster and appends MonsterRenamed', () => {
    const store = TestBed.inject(MonsterStoreService);

    store.renameMonster('Sir Nibbles');

    expect(store.monster().name).toBe('Sir Nibbles');
    expect(persistedTypes()).toEqual(['MonsterRenamed']);
    const event = store.pendingOutbox()[0].envelope.event as unknown as { name: string };
    expect(event.name).toBe('Sir Nibbles');
  });

  it('no-op mutations append nothing (empty title)', () => {
    const store = TestBed.inject(MonsterStoreService);
    store.addTask('   ', 'SNACK');
    expect(store.pendingOutbox().length).toBe(0);
    expect(localStorage.getItem(OUTBOX_KEY)).toBeNull();
  });

  it('the outbox survives a restart: a fresh instance reads the persisted queue', () => {
    const first = TestBed.inject(MonsterStoreService);
    first.addTask('Survivor', 'SNACK');
    const eventId = first.pendingOutbox()[0].envelope.event.eventId;

    // "Restart": a brand-new store instance over the same localStorage.
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const second = TestBed.inject(MonsterStoreService);

    expect(second.pendingOutbox().length).toBe(1);
    expect(second.pendingOutbox()[0].envelope.event.eventId).toBe(eventId);
    expect(second.pendingOutbox()[0].seq).toBeNull(); // still pending
  });

  it('applyOutboxAcks drops acked entries by eventId and keeps order', () => {
    const store = TestBed.inject(MonsterStoreService);
    store.addTask('One', 'SNACK');
    store.addTask('Two', 'SNACK');
    store.addTask('Three', 'SNACK');
    const ids = store.pendingOutbox().map(e => e.envelope.event.eventId);

    store.applyOutboxAcks([{ eventId: ids[1], seq: 7 }]);

    expect(store.pendingOutbox().map(e => e.envelope.event.eventId)).toEqual([ids[0], ids[2]]);
    expect(persistedIds()).toEqual([ids[0], ids[2]]);
  });

  it('a remote event applied through the reducer mutates state but never enters the outbox', () => {
    const store = TestBed.inject(MonsterStoreService);
    const remoteTask = new Model.StudyTask(
      'remote-1', 'From the phone', undefined, Model.TaskWeight.SNACK, false, 1700000000000
    );
    const remoteEvent = new Sync.TaskAdded('remote-ev-1', 1700000000000, remoteTask);

    store.applyRemoteEvent(remoteEvent);

    expect(store.tasks().map(t => t.id)).toContain('remote-1');
    expect(store.pendingOutbox().length).toBe(0);
    // And the merged state is persisted for the next reload.
    expect(localStorage.getItem(Storage.STORAGE_KEY)).toContain('remote-1');
  });

  it('a corrupted persisted outbox boots to an empty queue instead of throwing', () => {
    localStorage.setItem(OUTBOX_KEY, '{definitely not an outbox');
    const store = TestBed.inject(MonsterStoreService);
    expect(store.pendingOutbox().length).toBe(0);
  });

  it('renameMonster ignores empty names', () => {
    const store = TestBed.inject(MonsterStoreService);
    store.renameMonster('   ');
    expect(store.pendingOutbox().length).toBe(0);
  });

  it('a reloaded pending outbox keeps collecting new events after the restart', () => {
    const first = TestBed.inject(MonsterStoreService);
    first.addTask('First', 'SNACK');
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const second = TestBed.inject(MonsterStoreService);

    second.addExam('New exam', '2030-01-01');

    expect(persistedTypes()).toEqual(['TaskAdded', 'ExamAdded']);
    void first;
  });
});
