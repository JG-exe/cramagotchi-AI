import { Component, computed, inject } from '@angular/core';
import { ThemePreference, ThemeService } from '../services/theme.service';

/**
 * Three-state theme toggle (System / Dark / Light) in the sliding-toggle
 * language: one recessed track, one thumb gliding across the three
 * options. The label buttons stay real buttons (keyboard + tests).
 */
@Component({
  selector: 'app-theme-toggle',
  template: `
    <span
      class="theme-thumb"
      aria-hidden="true"
      data-testid="theme-toggle-thumb"
      [style.transform]="'translateX(' + activeIndex() * 100 + '%)'"
    ></span>
    @for (option of options; track option.value) {
      <button
        type="button"
        class="theme-option"
        [class.theme-option-active]="preference() === option.value"
        [attr.aria-pressed]="preference() === option.value"
        [attr.data-testid]="option.testId"
        (click)="select(option.value)"
      >{{ option.label }}</button>
    }
  `,
  styles: [
    `
      :host {
        position: relative;
        display: inline-grid;
        grid-template-columns: 1fr 1fr 1fr;
        align-items: stretch;
        min-height: var(--toggle-track-compact);
        padding: var(--toggle-inset);
        border-radius: var(--radius-pill);
        background: var(--color-surface-recessed, #f2eee8);
      }

      .theme-thumb {
        position: absolute;
        top: var(--toggle-inset);
        bottom: var(--toggle-inset);
        left: var(--toggle-inset);
        width: calc((100% - 2 * var(--toggle-inset)) / 3);
        border-radius: var(--radius-pill);
        background: var(--color-surface-elevated, #fffdf9);
        box-shadow: var(--shadow-diffuse-sm);
        transition: transform var(--duration-glide, 220ms) var(--ease-standard, ease);
        pointer-events: none;
      }

      .theme-option {
        position: relative;
        z-index: 1;
        appearance: none;
        border: none;
        background: transparent;
        color: var(--color-text-muted, #6e5d55);
        font-family: inherit;
        font-size: var(--text-xs);
        font-weight: var(--weight-semibold, 600);
        min-height: var(--toggle-option-compact);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0 var(--space-sm);
        border-radius: var(--radius-pill);
        cursor: pointer;
        white-space: nowrap;
        transition: color var(--duration-fast) var(--ease-standard, ease);
      }

      .theme-option-active {
        color: var(--color-text-primary, #2c221e);
        font-weight: var(--weight-bold, 700);
      }

      /* Phones: fills the header row; equal columns keep the thumb's inset
         the same on both sides. */
      @media (max-width: 767.98px) {
        :host {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          min-height: var(--toggle-track);
        }

        .theme-option {
          padding: 0 var(--space-2xs);
          font-size: var(--text-sm);
        }
      }
    `,
  ],
})
export class ThemeToggleComponent {
  private readonly theme = inject(ThemeService);

  readonly options: { value: ThemePreference; label: string; testId: string }[] = [
    { value: 'system', label: 'System', testId: 'theme-toggle-system' },
    { value: 'dark', label: 'Dark', testId: 'theme-toggle-dark' },
    { value: 'light', label: 'Light', testId: 'theme-toggle-light' },
  ];

  readonly preference = this.theme.preference;

  /** Index of the active option — drives the thumb's glide. */
  readonly activeIndex = computed(() =>
    this.options.findIndex((option) => option.value === this.preference()),
  );

  select(value: ThemePreference): void {
    this.theme.setPreference(value);
  }
}
