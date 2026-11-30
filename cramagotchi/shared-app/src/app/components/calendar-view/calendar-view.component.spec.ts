import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { signal } from '@angular/core';
import { CalendarViewComponent } from './calendar-view.component';
import { MonsterStoreService, ExamRef } from '../../services/monster-store.service';

/**
 * TDD Test Suite for the Calendar view page.
 * Written FIRST — must be reviewed before implementation.
 *
 * Contract under test:
 * - Monday-first month grid of the viewed month, padded to full weeks.
 * - Every deadline/exam whose `dateIso` falls in the viewed month renders
 *   inside its day cell (EXAM vs DEADLINE visually distinguished).
 * - Today's cell is highlighted; filler cells of adjacent months are muted.
 * - Prev/next buttons shift the viewed month, crossing year boundaries.
 * - Empty state when the viewed month holds no deadlines or exams.
 */

function createMockStore(exams: ExamRef[]) {
  return {
    exams: signal<ExamRef[]>(exams),
    dayTick: signal(0),
  };
}

/** `YYYY-MM-DD` for a day in the current month (safe: the 15th always exists). */
function isoInCurrentMonth(day: number): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/** `YYYY-MM-DD` for the 15th of a month `delta` months from now. */
function isoInOffsetMonth(delta: number): string {
  const now = new Date();
  const total = now.getFullYear() * 12 + now.getMonth() + delta;
  const year = Math.floor(total / 12);
  const month = ((total % 12) + 12) % 12;
  return `${year}-${String(month + 1).padStart(2, '0')}-15`;
}

describe('CalendarViewComponent', () => {
  let fixture: ComponentFixture<CalendarViewComponent>;
  let compiled: HTMLElement;
  let mockStore: ReturnType<typeof createMockStore>;

  function setup(exams: ExamRef[]): void {
    mockStore = createMockStore(exams);
    TestBed.configureTestingModule({
      imports: [CalendarViewComponent],
      providers: [{ provide: MonsterStoreService, useValue: mockStore }],
    });
    fixture = TestBed.createComponent(CalendarViewComponent);
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  }

  beforeEach(() => {
    setup([
      { id: 'e1', subjectTag: 'Math', dateIso: isoInCurrentMonth(15), kind: 'EXAM' },
      { id: 'e2', subjectTag: null, dateIso: isoInCurrentMonth(15), kind: 'DEADLINE' },
      { id: 'e3', subjectTag: 'History', dateIso: isoInCurrentMonth(2), kind: 'DEADLINE' },
    ]);
  });

  it('renders a Monday-first month grid with 7 weekday headers and the month label', () => {
    expect(compiled.querySelector('[data-testid="calendar-view"]')).toBeTruthy();

    const weekdays = compiled.querySelectorAll('[data-testid="calendar-weekday"]');
    expect(weekdays.length).toBe(7);
    // Monday-first: the first header is Monday's column.
    expect(weekdays[0].textContent?.trim()).toBe('M');

    const label = compiled.querySelector('[data-testid="calendar-month-label"]');
    expect(label?.textContent).toMatch(/(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}/);
  });

  it('renders every real day of the month plus muted filler cells padded to full weeks', () => {
    const now = new Date();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const offset = (new Date(now.getFullYear(), now.getMonth(), 1).getDay() + 6) % 7;
    const trailing = (7 - ((offset + daysInMonth) % 7)) % 7;

    const cells = compiled.querySelectorAll('[data-testid="calendar-day"]');
    expect(cells.length).toBe(offset + daysInMonth + trailing);

    const muted = compiled.querySelectorAll('[data-testid="calendar-day"].calendar-day-muted');
    expect(muted.length).toBe(offset + trailing);
  });

  it('highlights today’s cell', () => {
    const todayIso = isoInCurrentMonth(new Date().getDate());
    const todayCell = compiled.querySelector(`[data-testid="calendar-day"].calendar-day-today`);
    expect(todayCell).toBeTruthy();
    expect(todayCell?.getAttribute('data-date')).toBe(todayIso);
  });

  it('renders exam and deadline entries inside their correct day cell', () => {
    const dayCell = compiled.querySelector(`[data-date="${isoInCurrentMonth(15)}"]`);
    expect(dayCell).toBeTruthy();

    const items = dayCell!.querySelectorAll('[data-testid="calendar-item"]');
    expect(items.length).toBe(2);

    const otherDayCell = compiled.querySelector(`[data-date="${isoInCurrentMonth(2)}"]`);
    expect(otherDayCell!.querySelectorAll('[data-testid="calendar-item"]').length).toBe(1);
  });

  it('distinguishes EXAM entries from DEADLINE entries', () => {
    const dayCell = compiled.querySelector(`[data-date="${isoInCurrentMonth(15)}"]`)!;
    const kinds = Array.from(dayCell.querySelectorAll('[data-testid="calendar-item"]')).map(
      el => el.classList.contains('calendar-item-exam') ? 'EXAM' : 'DEADLINE',
    );
    expect(kinds.sort()).toEqual(['DEADLINE', 'EXAM']);
  });

  it('shows the subject tag on an entry that has one, and the time when present', () => {
    const dayCell = compiled.querySelector(`[data-date="${isoInCurrentMonth(15)}"]`)!;
    const subjects = Array.from(dayCell.querySelectorAll('[data-testid="calendar-item-subject"]')).map(
      el => el.textContent?.trim(),
    );
    expect(subjects).toContain('Math');
    expect(subjects).not.toContain('History'); // History lives on the 2nd

    // Swap the portfolio for a timed entry and re-render.
    mockStore.exams.set([{ id: 'e9', subjectTag: null, dateIso: isoInCurrentMonth(15), timeIso: '09:30', kind: 'EXAM' }]);
    fixture.detectChanges();
    const timedCell = compiled.querySelector(`[data-date="${isoInCurrentMonth(15)}"]`)!;
    expect(timedCell.textContent).toContain('09:30');
  });

  it('navigates to the previous and next month, including across year boundaries', () => {
    const labelOf = () =>
      (compiled.querySelector('[data-testid="calendar-month-label"]')?.textContent ?? '').trim();

    // Move forward 1 month, then back 2 (lands on the previous month).
    (compiled.querySelector('[data-testid="calendar-next"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    const nextLabel = labelOf();

    (compiled.querySelector('[data-testid="calendar-prev"]') as HTMLButtonElement).click();
    (compiled.querySelector('[data-testid="calendar-prev"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    const prevLabel = labelOf();

    expect(nextLabel).not.toBe(prevLabel);

    // Year boundary: the view now sits one month before today; walk back to
    // the previous December regardless of today's date.
    const start = new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1);
    const clicksToDecember = start.getMonth() + 1;
    for (let i = 0; i < clicksToDecember; i++) {
      (compiled.querySelector('[data-testid="calendar-prev"]') as HTMLButtonElement).click();
      fixture.detectChanges();
    }
    expect(labelOf()).toBe(`December ${start.getFullYear() - 1}`);
  });

  it('shows an empty state when the viewed month has no deadlines or exams', () => {
    // Navigate to a month offset from every seeded exam month.
    (compiled.querySelector('[data-testid="calendar-next"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    const empty = compiled.querySelector('[data-testid="calendar-empty"]');
    expect(empty).toBeTruthy();
    expect(compiled.querySelectorAll('[data-testid="calendar-item"]').length).toBe(0);
  });

  it('shows no entries in filler (adjacent-month) cells', () => {
    const mutedCells = compiled.querySelectorAll('[data-testid="calendar-day"].calendar-day-muted');
    for (const cell of Array.from(mutedCells)) {
      expect(cell.querySelectorAll('[data-testid="calendar-item"]').length).toBe(0);
    }
  });

  it('renders entries for a month reached via navigation (items follow the viewed month)', () => {
    // Exam three months out: seed it, then walk the view to it.
    mockStore.exams.set([{ id: 'e-later', subjectTag: 'Biology', dateIso: isoInOffsetMonth(3), kind: 'DEADLINE' }]);
    fixture.detectChanges();
    for (let i = 0; i < 3; i++) {
      (compiled.querySelector('[data-testid="calendar-next"]') as HTMLButtonElement).click();
      fixture.detectChanges();
    }
    const cell = compiled.querySelector(`[data-date="${isoInOffsetMonth(3)}"]`);
    expect(cell?.querySelector('[data-testid="calendar-item"]')).toBeTruthy();
  });
});
