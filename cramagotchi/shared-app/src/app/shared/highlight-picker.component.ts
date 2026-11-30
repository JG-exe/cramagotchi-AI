import { Component, inject } from '@angular/core';
import { HighlightService } from '../services/highlight.service';

/**
 * Highlight colour picker: preset swatches (the stock accent family —
 * each doubles as "set base to this hue") plus a native colour input
 * for anything else. Sage is the stock highlight, so picking it resets
 * to the shipped palette.
 */
@Component({
  selector: 'app-highlight-picker',
  template: `
    <div
      class="highlight-picker"
      role="group"
      aria-label="Highlight colour"
      data-testid="highlight-picker"
    >
      @for (preset of presets; track preset.id) {
        <button
          type="button"
          class="highlight-swatch"
          [class.highlight-swatch-active]="base() === preset.value"
          [attr.aria-pressed]="base() === preset.value"
          [attr.aria-label]="'Highlight colour: ' + preset.label"
          [attr.title]="preset.label"
          [style.background]="preset.value"
          [attr.data-testid]="'highlight-preset-' + preset.id"
          (click)="select(preset.value)"
        ></button>
      }
      <span class="highlight-divider" aria-hidden="true"></span>
      <label
        class="highlight-custom-label"
        aria-label="Custom highlight colour"
        title="Custom highlight colour"
        data-testid="highlight-custom-label"
      >
        <span
          class="highlight-custom-chip"
          [style.background]="base() ?? defaultHighlight"
          aria-hidden="true"
        >
          <!-- line-art pencil: the affordance that says "pick anything" -->
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path d="M13.5 3.5 L16.5 6.5 L7 16 L3.5 16.5 L4 13 Z"
                  fill="none" stroke="currentColor" stroke-width="1.6"
                  stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
        <span class="highlight-custom-text">Custom</span>
        <input
          type="color"
          class="highlight-custom-input"
          [value]="base() ?? defaultHighlight"
          data-testid="highlight-custom"
          (input)="select($any($event.target).value)"
        />
      </label>
    </div>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
      }

      .highlight-picker {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2xs, 0.25rem);
        padding: 4px 6px;
        border-radius: var(--radius-pill, 9999px);
        background: var(--color-surface-recessed, #f2eee8);
      }

      /* Presets: round dots in the stock accent family. */
      .highlight-swatch {
        appearance: none;
        border: none;
        width: 18px;
        height: 18px;
        padding: 0;
        border-radius: var(--radius-pill, 9999px);
        cursor: pointer;
        box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--color-espresso-dark, #2c221e) 18%, transparent);
        transition: transform var(--duration-fast, 150ms) var(--ease-standard, ease);
      }

      .highlight-swatch:hover {
        transform: scale(1.12);
      }

      .highlight-swatch-active {
        box-shadow:
          inset 0 0 0 1px color-mix(in srgb, var(--color-espresso-dark, #2c221e) 18%, transparent),
          0 0 0 2px var(--color-surface-elevated, #fffdf9),
          0 0 0 3.5px var(--color-text-primary, #2c221e);
      }

      .highlight-divider {
        width: 1px;
        align-self: stretch;
        margin: 2px 3px;
        background: var(--color-border-subtle, #e2e8f0);
      }

      /* Custom picker: a labelled chip (not a dot) filled with the
         currently picked colour — visually a different kind of control. */
      .highlight-custom-label {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: var(--space-2xs, 0.25rem);
        padding: 2px 8px 2px 2px;
        border-radius: var(--radius-pill, 9999px);
        background: var(--color-surface-elevated, #fffdf9);
        box-shadow: var(--shadow-diffuse-sm, 0 4px 14px -2px rgba(44, 34, 30, 0.08));
        cursor: pointer;
      }

      .highlight-custom-chip {
        width: 20px;
        height: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--radius-sm, 6px);
        color: var(--color-espresso-dark, #2c221e);
        mix-blend-mode: normal;
      }

      .highlight-custom-chip svg {
        width: 12px;
        height: 12px;
        filter: drop-shadow(0 0 1.5px rgba(255, 255, 255, 0.9));
      }

      .highlight-custom-text {
        font-family: inherit;
        font-size: var(--text-2xs, 0.68rem);
        font-weight: var(--weight-semibold, 600);
        color: var(--color-text-muted, #6e5d55);
        white-space: nowrap;
      }

      /* The native input is visually replaced by the chip but stays the
         accessible, keyboard-reachable control. */
      .highlight-custom-input {
        position: absolute;
        inset: 0;
        opacity: 0;
        width: 100%;
        height: 100%;
        cursor: pointer;
        border: none;
        padding: 0;
      }
    `,
  ],
})
export class HighlightPickerComponent {
  private readonly highlight = inject(HighlightService);

  readonly defaultHighlight = '#6E9E7B';

  readonly presets: { id: string; label: string; value: string }[] = [
    { id: 'sage', label: 'Sage (default)', value: '#6e9e7b' },
    { id: 'ochre', label: 'Ochre', value: '#d69749' },
    { id: 'terracotta', label: 'Terracotta', value: '#d97757' },
    { id: 'moss', label: 'Moss', value: '#84a590' },
    { id: 'rose', label: 'Rose clay', value: '#c97b7d' },
    { id: 'plum', label: 'Plum taupe', value: '#9e7b8f' },
  ];

  readonly base = this.highlight.base;

  select(value: string): void {
    // Sage is the stock palette — picking it means "no overrides".
    if (value.toLowerCase() === this.defaultHighlight.toLowerCase()) {
      this.highlight.reset();
      return;
    }
    this.highlight.setBase(value);
  }
}
