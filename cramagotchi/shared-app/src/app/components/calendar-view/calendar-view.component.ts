import { Component, computed, inject, signal } from '@angular/core';
import { MonsterStoreService, ExamRef } from '../../services/monster-store.service';
import { subjectTagToHue } from '../exam-portfolio/exam-portfolio.component';

/** One day in the calendar page's month grid; `iso` is null for
 *  leading/trailing filler days of adjacent months. */
export interface CalendarDayCell {
  day: number;
  iso: string | null;
  isToday: boolean;
  items: ExamRef[];
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

/**
 * Calendar page: a Monday-first month grid of every tracked deadline and
 * exam. Display-only — the chips on the List page stay the place where
 * deadlines are edited and finished. Grid math mirrors the fallback
 * date-picker calendar (proven against month/year boundaries).
 */
@Component({
  selector: 'app-calendar-view',
  standalone: true,
  imports: [],
  templateUrl: './calendar-view.component.html',
  styleUrl: './calendar-view.component.css',
})
export class CalendarViewComponent {
  readonly store = inject(MonsterStoreService);

  /** 0-based month, matching `new Date(month)` semantics. */
  readonly viewYear = signal(new Date().getFullYear());
  readonly viewMonth = signal(new Date().getMonth());

  /** Weekday header row, Monday-first. */
  readonly weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as const;

  readonly monthLabel = computed(
    () => `${MONTH_NAMES[this.viewMonth()]} ${this.viewYear()}`,
  );

  /** Today as a strict `YYYY-MM-DD` string, so cells can be highlighted.
   *  Re-reads the per-second tick so the highlight rolls over at midnight
   *  on a page left open overnight. */
  private readonly todayIso = computed(() => {
    this.store.dayTick();
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  });

  /** Monday-first grid of the viewed month, padded to full weeks, with
   *  each day's deadlines/exams attached. */
  readonly cells = computed<CalendarDayCell[]>(() => {
    const year = this.viewYear();
    const month = this.viewMonth();

    const byDate = new Map<string, ExamRef[]>();
    for (const exam of this.store.exams()) {
      const bucket = byDate.get(exam.dateIso);
      if (bucket) bucket.push(exam);
      else byDate.set(exam.dateIso, [exam]);
    }

    const cells: CalendarDayCell[] = [];
    const offset = (new Date(year, month, 1).getDay() + 6) % 7;
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = 0; i < offset; i++) {
      cells.push({ day: prevMonthDays - offset + 1 + i, iso: null, isToday: false, items: [] });
    }
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      cells.push({ day, iso, isToday: iso === this.todayIso(), items: byDate.get(iso) ?? [] });
    }
    const trailing = (7 - (cells.length % 7)) % 7;
    for (let day = 1; day <= trailing; day++) {
      cells.push({ day, iso: null, isToday: false, items: [] });
    }
    return cells;
  });

  /** Deadlines/exams falling inside the viewed month (empty-state trigger). */
  readonly viewedItemCount = computed(() =>
    this.cells().reduce((count, cell) => count + cell.items.length, 0),
  );

  shiftMonth(delta: number): void {
    const total = this.viewYear() * 12 + this.viewMonth() + delta;
    this.viewYear.set(Math.floor(total / 12));
    this.viewMonth.set(((total % 12) + 12) % 12);
  }

  subjectHue(subjectTag: string): number {
    return subjectTagToHue(subjectTag);
  }
}
