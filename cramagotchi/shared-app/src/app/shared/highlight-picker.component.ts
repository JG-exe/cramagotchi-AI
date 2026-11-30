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
      @for (preset of presets; track preset.value) {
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
      <label
        class="highlight-custom-label"
        aria-label="Custom highlight colour"
        title="Custom highlight colour"
      >
        <span
          class="highlight-swatch highlight-swatch-custom"
          [style.background]="base() ?? defaultHighlight"
          aria-hidden="true"
        ></span>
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

      .highlight-custom-label {
        position: relative;
        display: inline-flex;
        cursor: pointer;
      }

      .highlight-swatch-custom {
        pointer-events: none;
      }

      /* The native input is visually replaced by the swatch span but
         stays the accessible, keyboard-reachable control. */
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
