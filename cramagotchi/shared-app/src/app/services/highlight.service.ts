import { Injectable, signal } from '@angular/core';
import { deriveAccentPalette, isHexColour } from '../shared/colour';

/**
 * One highlight colour, from which the entire accent family is derived
 * (in both themes) by pure math — see colour.ts. The derived tokens are
 * written into a dynamically-injected <style> carrying a :root rule and
 * a [data-theme="dark"] rule; appended last, same specificity, so both
 * override the stock palette in stylesheet order without touching the
 * inline style of <html> (which would defeat the dark block).
 */
@Injectable({ providedIn: 'root' })
export class HighlightService {
  /** The picked base highlight, or null for the stock palette. */
  readonly base = signal<string | null>(readStoredBase());

  constructor() {
    // Boot with a stored preference: apply before anything renders.
    const stored = this.base();
    if (stored) this.writeOverrides(stored);
  }

  setBase(hex: string | null): void {
    const value = hex && isHexColour(hex) ? hex.toLowerCase() : null;
    try {
      if (value) localStorage.setItem(HIGHLIGHT_STORAGE_KEY, value);
      else localStorage.removeItem(HIGHLIGHT_STORAGE_KEY);
    } catch {
      /* private mode: highlight stays session-only */
    }
    this.base.set(value);
    if (value) this.writeOverrides(value);
    else this.removeOverrides();
  }

  /** Convenience for "back to stock". */
  reset(): void {
    this.setBase(null);
  }

  private writeOverrides(baseHex: string): void {
    const { light, dark } = deriveAccentPalette(baseHex);
    const rootRule = Object.entries(light)
      .map(([token, hex]) => `${token}: ${hex};`)
      .join(' ');
    const darkRule = Object.entries(dark)
      .map(([token, hex]) => `${token}: ${hex};`)
      .join(' ');
    const css = `:root { ${rootRule} }\n[data-theme="dark"] { ${darkRule} }`;

    let style = document.getElementById(ACCENT_STYLE_ELEMENT_ID) as HTMLStyleElement | null;
    if (!style) {
      style = document.createElement('style');
      style.id = ACCENT_STYLE_ELEMENT_ID;
      document.head.appendChild(style);
    }
    style.textContent = css;
  }

  private removeOverrides(): void {
    document.getElementById(ACCENT_STYLE_ELEMENT_ID)?.remove();
  }
}

export const HIGHLIGHT_STORAGE_KEY = 'cramagotchi.highlight';
export const ACCENT_STYLE_ELEMENT_ID = 'cramagotchi-accent-overrides';

function readStoredBase(): string | null {
  try {
    const stored = localStorage.getItem(HIGHLIGHT_STORAGE_KEY);
    return stored && isHexColour(stored) ? stored.toLowerCase() : null;
  } catch {
    return null;
  }
}
