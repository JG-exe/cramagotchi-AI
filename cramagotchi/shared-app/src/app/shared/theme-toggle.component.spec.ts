import { TestBed } from '@angular/core/testing';
import { ThemeService } from '../services/theme.service';
import { ThemeToggleComponent } from './theme-toggle.component';

/**
 * The three-state theme toggle (System / Dark / Light) mirrors the sliding
 * toggle language: one thumb gliding over three options, aria-pressed on
 * each, clicks routed through ThemeService.setPreference.
 */
describe('ThemeToggleComponent', () => {
  function render(): {
    compiled: HTMLElement;
    fixture: ReturnType<typeof TestBed.createComponent<ThemeToggleComponent>>;
    service: ThemeService;
  } {
    localStorage.removeItem('cramagotchi.theme');
    const fixture = TestBed.createComponent(ThemeToggleComponent);
    fixture.detectChanges();
    return {
      compiled: fixture.nativeElement as HTMLElement,
      fixture,
      service: TestBed.inject(ThemeService),
    };
  }

  it('renders the three options with the thumb hidden from assistive tech', () => {
    const { compiled } = render();

    for (const id of ['system', 'dark', 'light']) {
      expect(compiled.querySelector(`[data-testid="theme-toggle-${id}"]`)).toBeTruthy();
    }
    expect(compiled.querySelector('.theme-thumb')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('marks the active option with aria-pressed (system on boot)', () => {
    const { compiled } = render();

    const system = compiled.querySelector('[data-testid="theme-toggle-system"]') as HTMLButtonElement;
    const dark = compiled.querySelector('[data-testid="theme-toggle-dark"]') as HTMLButtonElement;
    expect(system.getAttribute('aria-pressed')).toBe('true');
    expect(dark.getAttribute('aria-pressed')).toBe('false');
  });

  it('routes clicks through ThemeService and flips the pressed state', () => {
    const { compiled, fixture, service } = render();

    (compiled.querySelector('[data-testid="theme-toggle-dark"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(service.preference()).toBe('dark');
    const dark = compiled.querySelector('[data-testid="theme-toggle-dark"]') as HTMLButtonElement;
    expect(dark.getAttribute('aria-pressed')).toBe('true');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
