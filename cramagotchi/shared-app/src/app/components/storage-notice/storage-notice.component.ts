import { Component } from '@angular/core';
import { storageFailing } from '../../shared/browser-storage';

/** Tells the user, on every page, while this browser cannot save. */
@Component({
  selector: 'app-storage-notice',
  standalone: true,
  template: `
    @if (failing()) {
      <p class="storage-notice" data-testid="storage-notice" role="status">
        Your progress can't be saved on this device. It will be gone after you reload.
      </p>
    }
  `,
  styles: [
    `
      .storage-notice {
        margin: 0 0 var(--space-lg);
        padding: var(--space-sm) var(--space-md);
        border: var(--stroke-thin) solid var(--color-accent-snack);
        border-radius: var(--radius-md);
        background: var(--color-surface-elevated);
        color: var(--color-text-primary);
        font-size: var(--text-sm);
      }
    `,
  ],
})
export class StorageNoticeComponent {
  readonly failing = storageFailing;
}
