import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { App } from './app';

/**
 * Phones: the header shows two buttons, Customize on the left and the account
 * on the right. Customize reveals the colour and theme settings below them.
 * Wider screens show the settings all the time and hide the button; that part
 * is CSS, so it is checked in a real browser.
 */
describe('header: customize', () => {
  let fixture: ComponentFixture<App>;

  const $ = <T extends HTMLElement>(testId: string): T =>
    fixture.nativeElement.querySelector(`[data-testid="${testId}"]`);
  const isOpen = (): boolean => $('customize-panel').classList.contains('customize-open');
  const toggle = (): void => {
    $('customize-button').click();
    fixture.detectChanges();
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [App] });
    fixture = TestBed.createComponent(App);
    fixture.detectChanges();
  });

  it('starts closed, with a button that says what it controls', () => {
    expect($('customize-button').textContent?.trim()).toBe('Customize');
    expect($('customize-button').getAttribute('aria-expanded')).toBe('false');
    expect($('customize-button').getAttribute('aria-controls')).toBe($('customize-panel').id);
    expect(isOpen()).toBe(false);
  });

  it('opens and closes with the same button', () => {
    toggle();
    expect(isOpen()).toBe(true);
    expect($('customize-button').getAttribute('aria-expanded')).toBe('true');

    toggle();
    expect(isOpen()).toBe(false);
    expect($('customize-button').getAttribute('aria-expanded')).toBe('false');
  });

  it('holds the colours and the theme, while the account stays outside', () => {
    expect($('customize-panel').querySelector('app-highlight-picker')).toBeTruthy();
    expect($('customize-panel').querySelector('app-theme-toggle')).toBeTruthy();
    expect($('customize-panel').contains($('account-button'))).toBe(false);
  });

  it('stays open while trying out themes', () => {
    toggle();
    $('theme-toggle-dark').click();
    fixture.detectChanges();
    $('theme-toggle-light').click();
    fixture.detectChanges();

    expect(isOpen()).toBe(true);
  });

  it('stays open when switching pages', () => {
    toggle();
    $('page-tab-add').click();
    fixture.detectChanges();

    expect(isOpen()).toBe(true);
  });
});
