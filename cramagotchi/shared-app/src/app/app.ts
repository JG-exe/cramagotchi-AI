import { Component, computed, inject, signal } from '@angular/core';
import { MonsterStoreService } from './services/monster-store.service';
import { ExamPortfolioComponent } from './components/exam-portfolio/exam-portfolio.component';
import { TaskQueueComponent } from './components/task-queue/task-queue.component';
import { MonsterSanctuaryComponent } from './components/monster-sanctuary/monster-sanctuary.component';
import { CalendarViewComponent } from './components/calendar-view/calendar-view.component';

/** The three view pages the header tabs switch between. */
export type ViewPage = 'list' | 'add' | 'calendar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ExamPortfolioComponent, TaskQueueComponent, MonsterSanctuaryComponent, CalendarViewComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly store = inject(MonsterStoreService);

  readonly pages: { id: ViewPage; label: string }[] = [
    { id: 'list', label: 'List' },
    { id: 'add', label: 'Add' },
    { id: 'calendar', label: 'Calendar' },
  ];

  /** Active view page — List on boot. */
  readonly activePage = signal<ViewPage>('list');

  /** Index of the active page — drives the nav thumb's glide. */
  readonly activeIndex = computed(() =>
    this.pages.findIndex((page) => page.id === this.activePage()),
  );

  goToPage(page: ViewPage): void {
    this.activePage.set(page);
  }
}
