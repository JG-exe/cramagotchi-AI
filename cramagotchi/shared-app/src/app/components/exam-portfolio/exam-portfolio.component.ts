import { Component, computed, inject, input, signal } from '@angular/core';
import { MonsterStoreService } from '../../services/monster-store.service';
import { formatExamDateDisplay, formatExamTimeDisplay } from '../../shared/exam-date';
import { ExamFormComponent } from '../exam-form/exam-form.component';
import { subjectHue } from '../../shared/subject-hue';

/**
 * Deadlines & Exams portfolio — lives above the Study Queue on the left
 * pane (mobile, web, desktop and Android all share this single layout).
 * Every dated item defaults to a plain DEADLINE and can be escalated —
 * never demoted blind — to a high-stakes EXAM from the same card.
 */
@Component({
  selector: 'app-exam-portfolio',
  standalone: true,
  imports: [ExamFormComponent],
  templateUrl: './exam-portfolio.component.html',
  styleUrl: './exam-portfolio.component.css',
})
export class ExamPortfolioComponent {
  readonly store = inject(MonsterStoreService);

  /** Which page slice this instance renders: everything ('full'), only the
   *  chip list and countdown ('list'), or only the add form ('add'). */
  readonly view = input<'full' | 'list' | 'add'>('full');

  /** Template-exposed date formatter (`DD Mon YYYY` for chip pills). */
  readonly formatExamDateDisplay = formatExamDateDisplay;
  /** Template-exposed time formatter (`HH:mm` for chip cards). */
  readonly formatExamTimeDisplay = formatExamTimeDisplay;

  /** Which exam/deadline chip is currently being edited (id), if any. */
  readonly editingExamId = signal<string | null>(null);

  /** True when the nearest upcoming dated item is the high-stakes EXAM kind. */
  readonly nearestIsExam = computed(() => this.store.nearestUpcomingExam()?.kind === 'EXAM');

  readonly overdueCount = computed(() => this.store.exams().filter(e => e.overdue).length);

  removeExam(examId: string): void {
    this.store.removeExam(examId);
  }

  /** "I'm done with this" — deadline chips only (an exam day is its own milestone;
   *  the engine refuses EXAM kind anyway). Removes the entry and feeds the
   *  monster: bonus XP when early, a fifth of the XP when overdue. */
  finishExam(examId: string): void {
    this.store.finishExam(examId);
  }

  readonly subjectHue = subjectHue;
}
