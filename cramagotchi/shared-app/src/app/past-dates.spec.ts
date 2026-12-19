import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { App } from './app';
import { MonsterStoreService } from './services/monster-store.service';
import { fromWireEvent, toWireEnvelope } from './sync-protocol';

/**
 * What happens once a date has passed:
 *  - an exam disappears by itself
 *  - a deadline stays, is marked overdue, and earns 20% of the XP
 * Days follow the device's own calendar: an item is past from midnight.
 */
describe('items whose date has passed', () => {
  /** 19 December 2026 at [hours]:[minutes], local time. */
  const dec19 = (hours: number, minutes = 0) => new Date(2026, 11, 19, hours, minutes);
  const midnightPassed = new Date(2026, 11, 20, 0, 30);

  let store: MonsterStoreService;
  let fixture: ComponentFixture<App>;

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(dec19(12));
    store = device();
  });
  afterEach(() => vi.useRealTimers());

  function device(): MonsterStoreService {
    localStorage.clear();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ imports: [App] });
    return TestBed.inject(MonsterStoreService);
  }

  function deliver(from: MonsterStoreService, to: MonsterStoreService): void {
    for (const entry of from.pendingOutbox().slice()) {
      const wire = JSON.parse(JSON.stringify(toWireEnvelope(entry.envelope.event)));
      to.applyRemoteEvent(fromWireEvent(wire)!);
    }
  }

  function render(): HTMLElement {
    fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  /** The app stays open while the clock moves on. */
  function clockMovesTo(time: Date): void {
    vi.setSystemTime(time);
    store.dayTick.update(t => t + 1);
    fixture?.detectChanges();
  }

  const $ = <T extends HTMLElement>(testId: string): T =>
    fixture.nativeElement.querySelector(`[data-testid="${testId}"]`);
  const all = (testId: string): HTMLElement[] =>
    Array.from(fixture.nativeElement.querySelectorAll(`[data-testid="${testId}"]`));
  const countdown = (): string => $('exam-countdown').textContent!.replace(/\s+/g, ' ').trim();
  const openPage = (page: string): void => {
    $(`page-tab-${page}`).click();
    fixture.detectChanges();
  };

  describe('exams', () => {
    it('stays listed all day and disappears at midnight, with the app open', () => {
      store.addExam('Maths', '2026-12-19', 'EXAM');
      render();

      clockMovesTo(dec19(23, 30));
      expect(all('exam-chip').length).toBe(1);

      clockMovesTo(midnightPassed);
      expect(all('exam-chip').length).toBe(0);
      expect(countdown()).toBe('No upcoming deadlines');
    });

    it('disappears from the calendar too', () => {
      store.addExam('Maths', '2026-12-19', 'EXAM');
      render();
      openPage('calendar');
      expect(all('calendar-item').length).toBe(1);

      clockMovesTo(midnightPassed);
      expect(all('calendar-item').length).toBe(0);
    });

    it('is never deleted on other devices: one moved to a later date comes back', () => {
      const phone = store;
      phone.addExam('Maths', '2026-12-19', 'EXAM');
      const laptop = device();
      deliver(phone, laptop);
      const sentByLaptop = laptop.pendingOutbox().length;

      // The laptop is offline while the phone reschedules the exam.
      phone.updateExam(phone.exams()[0].id, 'Maths', '2027-01-15', 'EXAM');
      vi.setSystemTime(midnightPassed);
      laptop.dayTick.update(t => t + 1);
      expect(laptop.exams()).toEqual([]);
      expect(laptop.pendingOutbox().length).toBe(sentByLaptop);

      deliver(phone, laptop);
      expect(laptop.exams().map(e => e.dateIso)).toEqual(['2027-01-15']);
    });

    it('cannot be added with a past date, which would make it vanish at once', () => {
      render();
      openPage('add');
      const type = (testId: string, value: string) => {
        $<HTMLInputElement>(testId).value = value;
        $(testId).dispatchEvent(new Event('input'));
        fixture.detectChanges();
      };
      const submit = () => {
        $('exam-form').dispatchEvent(new Event('submit'));
        fixture.detectChanges();
      };

      type('exam-input-subject', 'Maths');
      type('exam-input-date', '2026-12-18');
      $('exam-kind-exam').click();
      fixture.detectChanges();
      submit();
      expect($('exam-date-error').textContent?.trim()).toBe('That day has already passed.');
      expect(store.pendingOutbox().length).toBe(0); // nothing was added

      type('exam-input-date', '2026-12-19');
      submit();
      expect(store.exams().length).toBe(1);
    });
  });

  describe('deadlines', () => {
    it('stays and is marked overdue, in words as well as colour', () => {
      store.addExam('Essay', '2026-12-19');
      render();
      clockMovesTo(dec19(23, 30));
      expect($('exam-chip').classList.contains('exam-chip-overdue')).toBe(false);

      clockMovesTo(midnightPassed);
      expect($('exam-chip').classList.contains('exam-chip-overdue')).toBe(true);
      expect($('exam-chip').textContent).toContain('Overdue');

      openPage('calendar');
      expect($('calendar-item').classList.contains('calendar-item-overdue')).toBe(true);
      expect($('calendar-item').textContent).toContain('Overdue');
    });

    it('lists overdue items first', () => {
      store.addExam('Later', '2027-01-10');
      store.addExam('Essay', '2026-12-18');
      render();

      expect(all('exam-chip').map(c => c.textContent)).toEqual([
        expect.stringContaining('Essay'), expect.stringContaining('Later'),
      ]);
    });

    it('earns 5 XP instead of 25 when finished late, the same on every device', () => {
      const phone = store;
      phone.addExam('Essay', '2026-12-18');
      const laptop = device();
      deliver(phone, laptop);

      phone.finishExam(phone.exams()[0].id);
      deliver(phone, laptop);

      expect(phone.monster().xp).toBe(5);
      expect(laptop.monster().xp).toBe(5);
    });

    it('earns the full 25 until midnight on the due day, local time', () => {
      store.addExam('Essay', '2026-12-19');
      vi.setSystemTime(dec19(23, 30));
      store.finishExam(store.exams()[0].id);
      expect(store.monster().xp).toBe(25);
    });

    it('counts as late straight after midnight, local time', () => {
      store.addExam('Essay', '2026-12-19');
      vi.setSystemTime(midnightPassed);
      store.finishExam(store.exams()[0].id);
      expect(store.monster().xp).toBe(5);
    });

    it('has a Finish button that says late work earns less', () => {
      store.addExam('Essay', '2026-12-18');
      render();

      expect($('exam-chip-finish').getAttribute('title')).toBe('Finish late for 5 XP');
      expect($('exam-chip-finish').getAttribute('aria-label')).not.toContain('bonus');
    });
  });

  describe('the line at the top', () => {
    it('says Today instead of 0 days', () => {
      store.addExam('Maths', '2026-12-19', 'EXAM');
      render();
      expect(countdown()).toBe('Today → next exam');
    });

    it('still counts the days for anything later', () => {
      store.addExam('Essay', '2026-12-20');
      render();
      expect(countdown()).toBe('1 day → next deadline');
    });

    it('counts from the new day straight after midnight, local time', () => {
      store.addExam('Essay', '2026-12-20');
      render();
      clockMovesTo(midnightPassed);
      expect(countdown()).toBe('Today → next deadline');
    });

    it('mentions overdue deadlines when nothing else is coming', () => {
      store.addExam('Essay', '2026-12-18');
      render();
      expect(countdown()).toBe('1 overdue');
    });
  });
});
