import { TestBed } from '@angular/core/testing';
import {
  THEME_SYSTEM_MEDIA_QUERY,
  ThemeService,
  ThemeSystemQuery,
} from './theme.service';

/**
 * ThemeService contract:
 * - 'system' follows the OS-level prefers-color-scheme (live, via change events);
 * - 'light'/'dark' pin the theme regardless of the OS;
 * - the choice persists in localStorage;
 * - the resolved theme lands on <html data-theme="…"> and the theme-color meta
 *   (browser chrome tint), and colorScheme flips native controls.
 */
describe('ThemeService', () => {
  let changeListeners: ((event: { matches: boolean }) => void)[];
  let matches: boolean;

  function fakeSystemQuery(dark: boolean): ThemeSystemQuery {
    matches = dark;
    changeListeners = [];
    return {
      get matches() {
        return matches;
      },
      addEventListener: (_type, listener) => changeListeners.push(listener),
      removeEventListener: (_type, listener) => {
        changeListeners = changeListeners.filter((l) => l !== listener);
      },
    };
  }

  function createService(systemDark: boolean): ThemeService {
    TestBed.configureTestingModule({
      providers: [
        { provide: THEME_SYSTEM_MEDIA_QUERY, useValue: fakeSystemQuery(systemDark) },
      ],
    });
    return TestBed.inject(ThemeService);
  }

  beforeEach(() => {
    localStorage.removeItem('cramagotchi.theme');
    document.documentElement.removeAttribute('data-theme');
    document.querySelector('meta[name="theme-color"]')?.remove();
  });

  it('defaults to system and resolves light on a light OS', () => {
    const service = createService(false);

    expect(service.preference()).toBe('system');
    expect(service.resolvedTheme()).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('resolves dark when the OS prefers dark, and follows a live change', () => {
    const service = createService(false);
    expect(service.resolvedTheme()).toBe('light');

    matches = true;
    changeListeners.forEach((listener) => listener({ matches: true }));

    expect(service.resolvedTheme()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });

  it('pins explicit dark/light regardless of the OS and persists the choice', () => {
    const service = createService(true);

    service.setPreference('light');
    expect(service.resolvedTheme()).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('cramagotchi.theme')).toBe('light');

    service.setPreference('dark');
    expect(service.resolvedTheme()).toBe('dark');
    expect(localStorage.getItem('cramagotchi.theme')).toBe('dark');
  });

  it('restores a persisted preference on boot', () => {
    localStorage.setItem('cramagotchi.theme', 'dark');
    const service = createService(false);

    expect(service.preference()).toBe('dark');
    expect(service.resolvedTheme()).toBe('dark');
  });

  it('keeps the OS change from overriding an explicit preference', () => {
    const service = createService(false);
    service.setPreference('light');

    matches = true;
    changeListeners.forEach((listener) => listener({ matches: true }));

    expect(service.resolvedTheme()).toBe('light');
  });

  it('updates the theme-color meta (creating it if the shell lacks one)', () => {
    const service = createService(false);
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
      '#FAF6F0',
    );

    service.setPreference('dark');
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
      '#221A15',
    );
  });
});
