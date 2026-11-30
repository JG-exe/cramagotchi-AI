import { TestBed } from '@angular/core/testing';
import { SlidingToggleComponent } from './sliding-toggle.component';

/**
 * The two-option sliding toggle (Deadline/Exam) must convey its selection
 * to assistive tech, not only through the visual thumb: aria-pressed on
 * each option, aria-hidden on the decorative thumb.
 */
describe('SlidingToggleComponent', () => {
  function render(value: string = 'DEADLINE'): {
    compiled: HTMLElement;
    fixture: ReturnType<typeof TestBed.createComponent<SlidingToggleComponent>>;
  } {
    const fixture = TestBed.createComponent(SlidingToggleComponent);
    fixture.componentRef.setInput('left', 'Deadline');
    fixture.componentRef.setInput('right', 'Exam');
    fixture.componentRef.setInput('rightValue', 'EXAM');
    fixture.componentRef.setInput('value', value);
    fixture.componentRef.setInput('leftTestId', 'toggle-left');
    fixture.componentRef.setInput('rightTestId', 'toggle-right');
    fixture.detectChanges();
    return {
      compiled: fixture.nativeElement as HTMLElement,
      fixture,
    };
  }

  it('marks the selected option with aria-pressed and hides the thumb', () => {
    const { compiled } = render('DEADLINE');

    const left = compiled.querySelector('[data-testid="toggle-left"]') as HTMLButtonElement;
    const right = compiled.querySelector('[data-testid="toggle-right"]') as HTMLButtonElement;
    expect(left.getAttribute('aria-pressed')).toBe('true');
    expect(right.getAttribute('aria-pressed')).toBe('false');
    expect(compiled.querySelector('.toggle-thumb')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('flips aria-pressed when the other option is selected', () => {
    const { compiled } = render('EXAM');

    const left = compiled.querySelector('[data-testid="toggle-left"]') as HTMLButtonElement;
    const right = compiled.querySelector('[data-testid="toggle-right"]') as HTMLButtonElement;
    expect(left.getAttribute('aria-pressed')).toBe('false');
    expect(right.getAttribute('aria-pressed')).toBe('true');
  });

  it('emits the chosen side on click', () => {
    const { compiled, fixture } = render('DEADLINE');
    const changes: string[] = [];
    fixture.componentInstance.change.subscribe((side) => changes.push(side));

    (compiled.querySelector('[data-testid="toggle-right"]') as HTMLButtonElement).click();
    (compiled.querySelector('[data-testid="toggle-left"]') as HTMLButtonElement).click();

    expect(changes).toEqual(['right', 'left']);
  });
});
