import { Component, computed, inject, signal } from '@angular/core';
import { MonsterStoreService } from './services/monster-store.service';
import { StorageNoticeComponent } from './components/storage-notice/storage-notice.component';
import { ExamPortfolioComponent } from './components/exam-portfolio/exam-portfolio.component';
import { TaskQueueComponent } from './components/task-queue/task-queue.component';
import { MonsterSanctuaryComponent } from './components/monster-sanctuary/monster-sanctuary.component';
import { CalendarViewComponent } from './components/calendar-view/calendar-view.component';
import { FriendsPanelComponent } from './components/friends-panel/friends-panel.component';
import { ThemeToggleComponent } from './shared/theme-toggle.component';
import { HighlightPickerComponent } from './shared/highlight-picker.component';
import { AccountCardComponent } from './components/account-card/account-card.component';

/** The four view pages the header tabs switch between. */
export type ViewPage = 'list' | 'add' | 'calendar' | 'friends';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StorageNoticeComponent, ExamPortfolioComponent, TaskQueueComponent, MonsterSanctuaryComponent, CalendarViewComponent, FriendsPanelComponent, ThemeToggleComponent, HighlightPickerComponent, AccountCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  /** Phones: whether the colour and theme settings are showing. */
  readonly customizeOpen = signal(false);

  readonly store = inject(MonsterStoreService);

  readonly pages: { id: ViewPage; label: string }[] = [
    { id: 'list', label: 'List' },
    { id: 'add', label: 'Add' },
    { id: 'calendar', label: 'Calendar' },
    { id: 'friends', label: 'Friends' },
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

  /**
   * Arrow/Home/End navigation across the tabs (APG tabs pattern — the
   * roving tabindex means only the active tab is in the tab order, so the
   * arrows are its keyboard contract). Focus follows the selection.
   */
  onNavKeydown(event: KeyboardEvent): void {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const current = this.pages.findIndex(
      (page) => `page-tab-${page.id}` === (event.target as HTMLElement).id,
    );
    if (current === -1) return;
    const next = event.key === 'ArrowLeft'
      ? (current + this.pages.length - 1) % this.pages.length
      : event.key === 'ArrowRight'
        ? (current + 1) % this.pages.length
        : event.key === 'Home'
          ? 0
          : this.pages.length - 1;
    this.goToPage(this.pages[next].id);
    const nav = event.currentTarget as HTMLElement;
    nav.querySelector<HTMLButtonElement>(`[data-testid="page-tab-${this.pages[next].id}"]`)?.focus();
  }
}
