import { Component, computed, inject, signal } from '@angular/core';
import { MonsterStoreService, ExamRef } from '../../services/monster-store.service';
import { addMonths, isoDate, monthGrid, monthLabel, MonthDay, WEEKDAYS } from '../../shared/month-grid';
import { subjectHue } from '../../shared/subject-hue';

/** A month-grid day with the deadlines and exams that fall on it. */
export interface CalendarDayCell extends MonthDay {
  isToday: boolean;
  items: ExamRef[];
}

/**
 * Calendar page: a Monday-first month grid of every tracked deadline and
 * exam. Display-only — the chips on the List page stay the place where
 * deadlines are edited and finished.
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
  readonly weekdays = WEEKDAYS;

  readonly monthLabel = computed(() => monthLabel(this.viewYear(), this.viewMonth()));

  /** Today as a strict `YYYY-MM-DD` string, so cells can be highlighted.
   *  Re-reads the per-second tick so the highlight rolls over at midnight
   *  on a page left open overnight. */
  private readonly todayIso = computed(() => {
    this.store.dayTick();
    const now = new Date();
    return isoDate(now.getFullYear(), now.getMonth(), now.getDate());
  });

  /** Monday-first grid of the viewed month, padded to full weeks, with
   *  each day's deadlines/exams attached. */
  readonly cells = computed<CalendarDayCell[]>(() => {
    const byDate = new Map<string, ExamRef[]>();
    for (const exam of this.store.exams()) {
      const bucket = byDate.get(exam.dateIso);
      if (bucket) bucket.push(exam);
      else byDate.set(exam.dateIso, [exam]);
    }

    return monthGrid(this.viewYear(), this.viewMonth()).map(({ day, iso }) => ({
      day,
      iso,
      isToday: iso !== null && iso === this.todayIso(),
      items: (iso && byDate.get(iso)) || [],
    }));
  });

  /** Deadlines/exams falling inside the viewed month (empty-state trigger). */
  readonly viewedItemCount = computed(() =>
    this.cells().reduce((count, cell) => count + cell.items.length, 0),
  );

  shiftMonth(delta: number): void {
    const { year, month } = addMonths(this.viewYear(), this.viewMonth(), delta);
    this.viewYear.set(year);
    this.viewMonth.set(month);
  }

  readonly subjectHue = subjectHue;
}
