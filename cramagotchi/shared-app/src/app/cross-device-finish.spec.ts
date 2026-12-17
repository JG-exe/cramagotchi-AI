import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { MonsterStoreService } from './services/monster-store.service';
import { fromWireEvent, toWireEnvelope } from './sync-protocol';

/**
 * Finishing a deadline early feeds the monster, so the XP has to reach the
 * other devices. It travels on the existing ExamDeleted event as optional
 * fields: a plain removal, and every event already in a server log, carries
 * none and grants nothing.
 */
describe('finishing a deadline across devices', () => {
  beforeEach(() => localStorage.clear());

  function device(): MonsterStoreService {
    localStorage.clear();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    return TestBed.inject(MonsterStoreService);
  }

  /** Deliver everything `from` has queued, through the JSON wire format. */
  function deliver(from: MonsterStoreService, to: MonsterStoreService): void {
    for (const entry of from.pendingOutbox().slice()) {
      const wire = JSON.parse(JSON.stringify(toWireEnvelope(entry.envelope.event)));
      to.applyRemoteEvent(fromWireEvent(wire)!);
    }
  }

  /** Two devices that both know the same far-off deadline. */
  function pairWithDeadline(): [MonsterStoreService, MonsterStoreService] {
    const phone = device();
    const laptop = device();
    phone.addExam('Essay', '2099-06-01');
    deliver(phone, laptop);
    return [phone, laptop];
  }

  it('gives the other device the same XP, stage and break', () => {
    const [phone, laptop] = pairWithDeadline();

    phone.finishExam(phone.exams()[0].id);
    deliver(phone, laptop);

    expect(phone.monster().xp).toBe(60); // 25 base + 35 for a week or more early
    expect(laptop.monster().xp).toBe(60);
    expect(laptop.monster().stage).toBe(phone.monster().stage);
    expect(laptop.monster().sleepUntil).toBe(phone.monster().sleepUntil);
    expect(laptop.exams()).toEqual([]);
  });

  it('awards the XP once when the event is delivered twice', () => {
    const [phone, laptop] = pairWithDeadline();
    phone.finishExam(phone.exams()[0].id);

    deliver(phone, laptop);
    const finish = phone.pendingOutbox()[phone.pendingOutbox().length - 1].envelope.event;
    laptop.applyRemoteEvent(finish); // the same event once more

    expect(laptop.monster().xp).toBe(60);
  });

  it('the queued XP survives a restart before it was sent', () => {
    const [phone, laptop] = pairWithDeadline();
    // `laptop` booted last and shares this storage: play the finish there.
    laptop.finishExam(laptop.exams()[0].id);
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const restarted = TestBed.inject(MonsterStoreService);

    deliver(restarted, phone);

    expect(phone.monster().xp).toBe(60);
  });

  it('removing a deadline without finishing it grants nothing anywhere', () => {
    const [phone, laptop] = pairWithDeadline();

    phone.removeExam(phone.exams()[0].id);
    deliver(phone, laptop);

    expect(laptop.exams()).toEqual([]);
    expect(laptop.monster().xp).toBe(0);
  });

  it('a refused finish (EXAM kind) deletes nothing on other devices', () => {
    const phone = device();
    phone.addExam('Finals', '2099-06-01', 'EXAM');
    const queued = phone.pendingOutbox().length;

    phone.finishExam(phone.exams()[0].id);

    expect(phone.exams().length).toBe(1);
    expect(phone.pendingOutbox().length).toBe(queued);
  });
});
