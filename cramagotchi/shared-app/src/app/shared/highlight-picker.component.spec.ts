import { TestBed } from '@angular/core/testing';
import { HighlightService, HIGHLIGHT_STORAGE_KEY } from '../services/highlight.service';
import { HighlightPickerComponent } from './highlight-picker.component';

/**
 * The highlight picker: preset swatches + a native colour input. Every
 * control routes through HighlightService; the active preset carries
 * aria-pressed; the custom input reflects (and sets) the current base.
 */
describe('HighlightPickerComponent', () => {
  function render(): {
    compiled: HTMLElement;
    fixture: ReturnType<typeof TestBed.createComponent<HighlightPickerComponent>>;
    service: HighlightService;
  } {
    localStorage.removeItem(HIGHLIGHT_STORAGE_KEY);
    document.getElementById('cramagotchi-accent-overrides')?.remove();
    TestBed.resetTestingModule();
    const fixture = TestBed.createComponent(HighlightPickerComponent);
    fixture.detectChanges();
    return {
      compiled: fixture.nativeElement as HTMLElement,
      fixture,
      service: TestBed.inject(HighlightService),
    };
  }

  it('renders a swatch per preset plus a custom colour input', () => {
    const { compiled } = render();

    expect(compiled.querySelectorAll('[data-testid^="highlight-preset-"]').length).toBeGreaterThanOrEqual(6);
    const custom = compiled.querySelector('[data-testid="highlight-custom"]') as HTMLInputElement;
    expect(custom?.type).toBe('color');
  });

  it('routes preset clicks through the service and marks the active preset', () => {
    const { compiled, fixture, service } = render();

    (compiled.querySelector('[data-testid="highlight-preset-terracotta"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(service.base()).toBe('#d97757');
    const active = compiled.querySelector('[data-testid="highlight-preset-terracotta"]') as HTMLButtonElement;
    expect(active.getAttribute('aria-pressed')).toBe('true');
  });

  it('the custom input sets the base and clears the active preset', () => {
    const { compiled, fixture, service } = render();

    const custom = compiled.querySelector('[data-testid="highlight-custom"]') as HTMLInputElement;
    custom.value = '#8A5A44';
    custom.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(service.base()).toBe('#8a5a44');
    const anyActive = compiled.querySelector('[data-testid^="highlight-preset-"][aria-pressed="true"]');
    expect(anyActive).toBeNull();
  });
});
