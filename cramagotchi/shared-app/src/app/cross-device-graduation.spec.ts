import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import { MonsterStoreService } from './services/monster-store.service';
import { fromWireEvent, toWireEnvelope } from './sync-protocol';

/**
 * A graduation retires the monster into the gallery (in a sleeping or idle
 * pose) and rolls a colour for the new egg. Each device works that out for
 * itself when the event arrives, so both rolls have to come out the same.
 */
describe('graduating across devices', () => {
  const STORAGE_KEY = com.cramagotchi.storage.StorageRepository.STORAGE_KEY;

  /** One completion away from graduating, with a task and a far-off deadline. */
  const ALMOST_GRADUATED = JSON.stringify({
    tasks: [{ id: 'task-1', title: 'Capstone', weight: 'MEAL', completed: false, createdAt: 1.7e12 }],
    monster: { name: 'Munch', xp: 295, stage: 'SCHOLAR', status: 'IDLE', lastFedAt: 1.7e12, hue: 180 },
    exams: [{ id: 'exam-1', subjectTag: 'Essay', dateIso: '2099-06-01', kind: 'DEADLINE' }],
    collection: [],
  });

  /** Spread over the whole range, so one lucky match cannot hide the bug. */
  const ROLLS = [0.02, 0.2, 0.4, 0.6, 0.8, 0.97];

  const WAYS: Array<[string, (store: MonsterStoreService) => void]> = [
    ['completing a task', store => store.completeTask('task-1')],
    ['finishing a deadline early', store => store.finishExam('exam-1')],
  ];

  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  function boot(): MonsterStoreService {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    return TestBed.inject(MonsterStoreService);
  }

  function device(): MonsterStoreService {
    localStorage.clear();
    localStorage.setItem(STORAGE_KEY, ALMOST_GRADUATED);
    return boot();
  }

  /** Deliver everything `from` has queued, through the JSON wire format. */
  function deliver(from: MonsterStoreService, to: MonsterStoreService): void {
    for (const entry of from.pendingOutbox().slice()) {
      const wire = JSON.parse(JSON.stringify(toWireEnvelope(entry.envelope.event)));
      to.applyRemoteEvent(fromWireEvent(wire)!);
    }
  }

  function graduate(store: MonsterStoreService, how: (s: MonsterStoreService) => void, roll: number): void {
    const random = vi.spyOn(Math, 'random').mockReturnValue(roll);
    how(store);
    random.mockRestore();
    expect(store.collection().length).toBe(1);
  }

  for (const [name, how] of WAYS) {
    it(`${name}: the new egg has the same colour on both devices`, () => {
      for (const roll of ROLLS) {
        const phone = device();
        const laptop = device();
        graduate(phone, how, roll);
        deliver(phone, laptop);

        expect(laptop.collection().length).toBe(1);
        expect(laptop.monster().hue, `roll ${roll}`).toBe(phone.monster().hue);
      }
    });

    it(`${name}: the retired monster looks the same on both devices`, () => {
      for (const roll of ROLLS) {
        const phone = device();
        const laptop = device();
        graduate(phone, how, roll);
        deliver(phone, laptop);

        expect(laptop.collection(), `roll ${roll}`).toEqual(phone.collection());
      }
    });
  }

  it('still matches when the app restarts before the event was sent', () => {
    for (const roll of ROLLS) {
      const laptop = device();
      const phone = device(); // booted last, so the storage is this device's
      graduate(phone, s => s.completeTask('task-1'), roll);
      const restarted = boot();
      deliver(restarted, laptop);

      expect(laptop.monster().hue, `roll ${roll}`).toBe(restarted.monster().hue);
      expect(laptop.collection(), `roll ${roll}`).toEqual(restarted.collection());
    }
  });

  it('keeps colours random: graduations do not all give the same egg', () => {
    const hues = new Set<number | undefined>();
    for (let i = 0; i < 12; i++) {
      const store = device();
      store.completeTask('task-1');
      hues.add(store.monster().hue);
    }
    expect(hues.size).toBeGreaterThan(3);
  });
});
