import { TestBed } from '@angular/core/testing';
import { HighlightService, HIGHLIGHT_STORAGE_KEY, ACCENT_STYLE_ELEMENT_ID } from './highlight.service';
import { ACCENT_ROLES, DEFAULT_HIGHLIGHT } from '../shared/colour';

/**
 * HighlightService contract:
 * - no stored preference → no style element, stock palette applies;
 * - setBase writes a <style> carrying both a :root rule (light) and a
 *   [data-theme="dark"] rule (dark), persisting the hex;
 * - reset removes the style element and the stored preference;
 * - re-setting is idempotent (same element, updated content);
 * - the persisted choice is restored on boot.
 */
describe('HighlightService', () => {
  function create(stored?: string): HighlightService {
    document.getElementById(ACCENT_STYLE_ELEMENT_ID)?.remove();
    TestBed.resetTestingModule();
    if (stored) localStorage.setItem(HIGHLIGHT_STORAGE_KEY, stored);
    else localStorage.removeItem(HIGHLIGHT_STORAGE_KEY);
    return TestBed.inject(HighlightService);
  }

  it('leaves the DOM untouched when no preference is stored', () => {
    create();

    expect(document.getElementById(ACCENT_STYLE_ELEMENT_ID)).toBeNull();
  });

  it('injects light + dark override rules and persists the choice', () => {
    const service = create();
    service.setBase('#D97757');

    const style = document.getElementById(ACCENT_STYLE_ELEMENT_ID) as HTMLStyleElement | null;
    expect(style).toBeTruthy();
    expect(style?.textContent).toContain(':root');
    expect(style?.textContent).toContain('[data-theme="dark"]');
    expect(style?.textContent).toContain('--color-sage-base');
    expect(style?.textContent).toContain('--color-cream-base');
    expect(style?.textContent).toContain('--tag-sage-bg');
    expect(localStorage.getItem(HIGHLIGHT_STORAGE_KEY)).toBe('#d97757');
  });

  it('reset removes the overrides and the stored preference', () => {
    const service = create();
    service.setBase('#D97757');
    service.reset();

    expect(document.getElementById(ACCENT_STYLE_ELEMENT_ID)).toBeNull();
    expect(localStorage.getItem(HIGHLIGHT_STORAGE_KEY)).toBeNull();
  });

  it('reuses one style element across updates', () => {
    const service = create();
    service.setBase('#D97757');
    const first = document.getElementById(ACCENT_STYLE_ELEMENT_ID);
    service.setBase('#9E7B8F');

    expect(document.getElementById(ACCENT_STYLE_ELEMENT_ID)).toBe(first);
  });

  it('restores a persisted highlight on boot', () => {
    create('#D97757');

    const style = document.getElementById(ACCENT_STYLE_ELEMENT_ID) as HTMLStyleElement;
    expect(style.textContent).toBeTruthy();
  });

  it('every role token is overridden in both themes', () => {
    const service = create();
    service.setBase('#84A590');

    const style = document.getElementById(ACCENT_STYLE_ELEMENT_ID) as HTMLStyleElement;
    for (const role of ACCENT_ROLES) {
      expect(style.textContent).toContain(`${role.token}:`);
    }
    expect(style.textContent).not.toContain(DEFAULT_HIGHLIGHT.toLowerCase());
  });
});
