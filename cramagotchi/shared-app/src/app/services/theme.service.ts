import { InjectionToken, Injectable, computed, inject, signal } from '@angular/core';

/** User-selectable theme preference (the toggle's three states). */
export type ThemePreference = 'system' | 'dark' | 'light';

/** Minimal surface of MediaQueryList the service needs (faked in tests). */
export interface ThemeSystemQuery {
  readonly matches: boolean;
  addEventListener(type: 'change', listener: (event: { matches: boolean }) => void): void;
  removeEventListener(type: 'change', listener: (event: { matches: boolean }) => void): void;
}

/** The OS-level dark preference; overridable so tests can pin it. */
export const THEME_SYSTEM_MEDIA_QUERY = new InjectionToken<ThemeSystemQuery | null>(
  'cramagotchi.theme.systemQuery',
  {
    factory: () =>
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null,
  },
);

/** localStorage key — keep in sync with the pre-paint script in index.html. */
export const THEME_STORAGE_KEY = 'cramagotchi.theme';

/** Browser-chrome tint per resolved theme (matches --color-bg-primary). */
const THEME_COLOR: Record<'light' | 'dark', string> = {
  light: '#FAF6F0',
  dark: '#221A15',
};

function readStoredPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'dark' || stored === 'light' ? stored : 'system';
  } catch {
    return 'system';
  }
}

/**
 * Resolves the rendered theme from the user preference and the OS setting.
 * The resolved theme is written imperatively (no effect scheduling) to
 * `<html data-theme="…">`, `<html style="color-scheme">` and the
 * theme-color meta, so a single call always leaves the DOM consistent.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly systemQuery = inject(THEME_SYSTEM_MEDIA_QUERY);

  /** Live mirror of the OS-level dark preference (matters for 'system'). */
  private readonly systemPrefersDark = signal(this.systemQuery?.matches ?? false);

  /** The raw preference as chosen in the UI (or restored from storage). */
  readonly preference = signal<ThemePreference>(readStoredPreference());

  /** The theme actually rendered: explicit choice wins, system follows the OS. */
  readonly resolvedTheme = computed<'light' | 'dark'>(() => {
    const preference = this.preference();
    if (preference !== 'system') return preference;
    return this.systemPrefersDark() ? 'dark' : 'light';
  });

  private readonly onSystemChange = (event: { matches: boolean }): void => {
    this.systemPrefersDark.set(event.matches);
    this.applyTheme();
  };

  constructor() {
    this.applyTheme();
    this.systemQuery?.addEventListener('change', this.onSystemChange);
  }

  setPreference(preference: ThemePreference): void {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, preference);
    } catch {
      /* private mode: theme stays session-only */
    }
    this.preference.set(preference);
    this.applyTheme();
  }

  private applyTheme(): void {
    const theme = this.resolvedTheme();
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', THEME_COLOR[theme]);
  }
}
