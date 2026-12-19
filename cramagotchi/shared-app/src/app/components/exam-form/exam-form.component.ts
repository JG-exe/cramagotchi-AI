import { Component, OnInit, WritableSignal, computed, inject, input, output, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MonsterStoreService, ExamKind, ExamRef } from '../../services/monster-store.service';
import { DateMaskDirective } from '../../shared/date-mask.directive';
import { SlidingToggleComponent } from '../../shared/sliding-toggle.component';
import { InvalidFlashDirective } from '../../shared/invalid-flash.directive';
import { isValidIsoDate, isValidIsoTime, maskIsoTime } from '../../shared/exam-date';
import { addMonths, monthGrid, monthLabel, MonthDay, todayIso, WEEKDAYS } from '../../shared/month-grid';

/** What differs between the two uses of the form, besides its buttons. */
const ADD = {
  nameError: 'Give the item a name (e.g. MATH) first.',
  testIds: {
    form: 'exam-form',
    subject: 'exam-input-subject',
    subjectError: 'exam-form-error',
    date: 'exam-input-date',
    dateError: 'exam-date-error',
    time: 'exam-input-time',
    timeError: 'exam-time-error',
    kind: 'exam-kind-toggle',
    kindDeadline: 'exam-kind-deadline',
    kindExam: 'exam-kind-exam',
  },
};
const EDIT: typeof ADD = {
  nameError: 'The name cannot be empty — restore one or cancel.',
  testIds: {
    form: 'exam-edit-form',
    subject: 'exam-edit-subject',
    subjectError: 'exam-edit-error',
    date: 'exam-edit-date',
    dateError: 'exam-edit-date-error',
    time: 'exam-edit-time',
    timeError: 'exam-edit-time-error',
    kind: 'exam-edit-kind',
    kindDeadline: 'exam-edit-kind-deadline',
    kindExam: 'exam-edit-kind-exam',
  },
};

/**
 * The one form for a deadline or exam: adds a new item, or edits [exam]
 * when that is given. Every item is a named, dated commitment; only the
 * time of day is optional.
 */
@Component({
  selector: 'app-exam-form',
  standalone: true,
  imports: [NgTemplateOutlet, FormsModule, DateMaskDirective, SlidingToggleComponent, InvalidFlashDirective],
  templateUrl: './exam-form.component.html',
  styleUrl: './exam-form.component.css',
  host: { '(document:keydown.escape)': 'closeFallbackCalendar()' },
})
export class ExamFormComponent implements OnInit {
  private readonly store = inject(MonsterStoreService);

  /** The item being edited; null for the add form. */
  readonly exam = input<ExamRef | null>(null);

  /** The edit was saved or cancelled. */
  readonly closed = output<void>();

  readonly mode = computed(() => (this.exam() ? EDIT : ADD));

  readonly subject = signal('');
  readonly date = signal('');
  /** Optional time of day (`HH:mm`, masked as typed; '' = all-day). */
  readonly time = signal('');
  /** Every dated item starts as a plain deadline; escalate to EXAM explicitly. */
  readonly kind = signal<ExamKind>('DEADLINE');

  /** Quiet inline rejection copy, shown directly under the related field. */
  readonly nameError = signal<string | null>(null);
  readonly dateError = signal<string | null>(null);
  readonly timeError = signal<string | null>(null);

  /** Invalid-submit pulses (shake + red flash), one counter per element. */
  readonly nameInvalidCount = signal(0);
  readonly dateInvalidCount = signal(0);
  readonly timeInvalidCount = signal(0);
  readonly submitInvalidCount = signal(0);

  /** The submit button is inactive until a name and a valid date are present. */
  readonly canSubmit = computed(
    () => this.subject().trim().length > 0 && isValidIsoDate(this.date()),
  );

  /** Filled once: a sync arriving mid-edit must not overwrite what is typed. */
  ngOnInit(): void {
    this.fill(this.exam());
  }

  onSubjectInput(value: string): void {
    this.subject.set(value);
    this.nameError.set(null);
  }

  onDateInput(value: string): void {
    this.date.set(value);
    this.dateError.set(null);
  }

  onTimeInput(value: string): void {
    this.time.set(maskIsoTime(value));
    this.timeError.set(null);
  }

  onKindToggle(side: 'left' | 'right'): void {
    this.kind.set(side === 'right' ? 'EXAM' : 'DEADLINE');
    this.dateError.set(null);
  }

  onSubmit(): void {
    const subject = this.subject().trim();
    if (!subject) {
      this.reject(this.nameError, this.nameInvalidCount, this.mode().nameError);
      return;
    }
    const date = this.date();
    if (!isValidIsoDate(date)) {
      this.reject(this.dateError, this.dateInvalidCount, 'Enter a valid date (YYYY-MM-DD).');
      return;
    }
    // Past exams are hidden, so this one would vanish as soon as it is saved.
    if (this.kind() === 'EXAM' && date < todayIso()) {
      this.reject(this.dateError, this.dateInvalidCount, 'That day has already passed.');
      return;
    }
    const time = this.time().trim();
    if (time && !isValidIsoTime(time)) {
      this.reject(this.timeError, this.timeInvalidCount, 'Time is optional, but must be HH:mm (24h).');
      return;
    }

    const exam = this.exam();
    if (exam) {
      this.store.updateExam(exam.id, subject, date, this.kind(), time || null);
      this.closed.emit();
    } else {
      this.store.addExam(subject, date, this.kind(), time || null);
      this.fill(null);
    }
  }

  /** Explains the problem, shakes the field and flashes the button for one cycle. */
  private reject(
    error: WritableSignal<string | null>, flash: WritableSignal<number>, message: string
  ): void {
    error.set(message);
    flash.update(c => c + 1);
    this.submitInvalidCount.update(c => c + 1);
  }

  private fill(exam: ExamRef | null): void {
    this.subject.set(exam?.subjectTag ?? '');
    this.date.set(exam?.dateIso ?? '');
    this.time.set(exam?.timeIso ?? '');
    this.kind.set(exam?.kind ?? 'DEADLINE');
    this.nameError.set(null);
    this.dateError.set(null);
    this.timeError.set(null);
  }

  /* ── Date picker ──────────────────────────────────────────────────── */

  /**
   * Opens the browser/WebView native date picker from a click gesture
   * (especially valuable on Android/mobile where typing is clumsy).
   * Engines without `showPicker()` — JavaFX WebView on desktop — get the
   * component-rendered fallback calendar instead: from the calendar button
   * it always opens; from a bare input click it stays closed so the masked
   * typing flow is never hijacked.
   */
  openDatePicker(picker: HTMLInputElement, opener: 'input' | 'button' = 'input'): void {
    picker.value = this.date();
    try {
      const native = picker as HTMLInputElement & { showPicker?: () => void };
      if (typeof native.showPicker === 'function') {
        native.showPicker();
        return;
      }
    } catch {
      // transient-activation or engine quirk — fall back below
    }
    if (opener === 'button') this.openFallbackCalendar();
  }

  /** A picker always yields strict `YYYY-MM-DD`, or '' when cleared. */
  onPickedDate(iso: string, field: HTMLInputElement): void {
    if (!isValidIsoDate(iso)) return;
    this.onDateInput(iso);
    field.value = iso;
  }

  /* ── Fallback calendar (engines without native showPicker) ────────── */

  readonly calendarOpen = signal(false);
  private readonly calendarYear = signal(0);
  /** 0-based month, matching `new Date(month)` semantics. */
  private readonly calendarMonth = signal(0);
  /** Weekday header row, Monday-first. */
  readonly calendarWeekdays = WEEKDAYS;

  readonly calendarMonthLabel = computed(
    () => monthLabel(this.calendarYear(), this.calendarMonth()),
  );

  /** Monday-first grid of the viewed month, padded to full weeks. */
  readonly calendarCells = computed(
    () => monthGrid(this.calendarYear(), this.calendarMonth()),
  );

  /** Opens on the picked month, else on today's. */
  private openFallbackCalendar(): void {
    const picked = /^(\d{4})-(\d{2})/.exec(this.date());
    const now = new Date();
    this.calendarYear.set(picked ? Number(picked[1]) : now.getFullYear());
    this.calendarMonth.set(picked ? Number(picked[2]) - 1 : now.getMonth());
    this.calendarOpen.set(true);
  }

  closeFallbackCalendar(): void {
    this.calendarOpen.set(false);
  }

  shiftCalendarMonth(delta: number): void {
    const { year, month } = addMonths(this.calendarYear(), this.calendarMonth(), delta);
    this.calendarYear.set(year);
    this.calendarMonth.set(month);
  }

  selectFallbackDay(cell: MonthDay, field: HTMLInputElement): void {
    if (!cell.iso) return;
    this.onPickedDate(cell.iso, field);
    this.closeFallbackCalendar();
  }
}
