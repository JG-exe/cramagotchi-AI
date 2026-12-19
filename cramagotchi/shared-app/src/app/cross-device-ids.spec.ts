import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { MonsterStoreService } from './services/monster-store.service';

/**
 * Two devices on one account create entities independently, so ids must be
 * unique across devices, not just within one save. The SyncReducer treats an
 * Added event with a known id as a duplicate: a clash silently drops the
 * other device's task and points later events at the wrong one.
 */
describe('entity ids across devices', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  /** A store booted as a separate device with its own, empty storage. */
  function device(): MonsterStoreService {
    localStorage.clear();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    return TestBed.inject(MonsterStoreService);
  }

  /** Deliver everything `from` has queued to `to`, as a broadcast would. */
  function deliver(from: MonsterStoreService, to: MonsterStoreService): void {
    for (const entry of from.pendingOutbox().slice()) to.applyRemoteEvent(entry.envelope.event);
  }

  const taskTitles = (s: MonsterStoreService) => s.tasks().map(t => t.title).sort();
  const examNames = (s: MonsterStoreService) => s.exams().map(e => e.subjectTag).sort();

  it('tasks added on two devices both survive the exchange', () => {
    const phone = device();
    const laptop = device();
    phone.addTask('Read chapter 4', 'SNACK');
    laptop.addTask('Write essay', 'MEAL');

    deliver(phone, laptop);
    deliver(laptop, phone);

    expect(taskTitles(phone)).toEqual(['Read chapter 4', 'Write essay']);
    expect(taskTitles(laptop)).toEqual(['Read chapter 4', 'Write essay']);
  });

  it('completing a task on one device never completes a different task on the other', () => {
    const phone = device();
    const laptop = device();
    phone.addTask('Read chapter 4', 'SNACK');
    laptop.addTask('Write essay', 'MEAL');
    phone.completeTask(phone.tasks()[0].id);

    deliver(phone, laptop);

    expect(laptop.tasks().find(t => t.title === 'Write essay')?.completed).toBe(false);
  });

  it('exams added on two devices both survive the exchange', () => {
    const phone = device();
    const laptop = device();
    phone.addExam('Maths', '2030-06-01');
    laptop.addExam('History', '2030-07-01');

    deliver(phone, laptop);
    deliver(laptop, phone);

    expect(examNames(phone)).toEqual(['History', 'Maths']);
    expect(examNames(laptop)).toEqual(['History', 'Maths']);
  });

  it('the newest edit wins on both devices, whatever the delivery order', () => {
    const phone = device();
    const laptop = device();
    const clock = vi.spyOn(Date, 'now').mockReturnValue(1_000);
    phone.addTask('Draft', 'SNACK');
    phone.addExam('Maths', '2030-06-01');
    deliver(phone, laptop);
    const [task, exam] = [phone.tasks()[0].id, phone.exams()[0].id];

    clock.mockReturnValue(2_000);
    phone.updateTask(task, 'Older edit', 'SNACK');
    phone.updateExam(exam, 'Older', '2030-06-01');
    clock.mockReturnValue(3_000);
    laptop.updateTask(task, 'Newer edit', 'SNACK');
    laptop.updateExam(exam, 'Newer', '2030-06-01');
    deliver(phone, laptop);
    deliver(laptop, phone);

    expect(taskTitles(phone)).toEqual(['Newer edit']);
    expect(taskTitles(laptop)).toEqual(['Newer edit']);
    expect(examNames(phone)).toEqual(['Newer']);
    expect(examNames(laptop)).toEqual(['Newer']);
  });

  it('a deleted entity\'s id is never reused, so a late delete cannot hit a new one', () => {
    const store = device();
    store.addTask('Old', 'SNACK');
    store.addExam('Old exam', '2030-06-01');
    const oldTask = store.tasks()[0].id;
    const oldExam = store.exams()[0].id;
    store.deleteTask(oldTask);
    store.removeExam(oldExam);

    store.addTask('New', 'SNACK');
    store.addExam('New exam', '2030-06-01');

    expect(store.tasks()[0].id).not.toBe(oldTask);
    expect(store.exams()[0].id).not.toBe(oldExam);
  });
});
