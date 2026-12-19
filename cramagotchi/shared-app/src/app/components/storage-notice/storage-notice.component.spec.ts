import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { StorageNoticeComponent } from './storage-notice.component';
import { readItem, removeItem, writeItem } from '../../shared/browser-storage';

/**
 * Full or blocked storage never breaks the app, but everything is then lost
 * on reload. The user has to know: one calm notice, for as long as it lasts.
 */
describe('StorageNoticeComponent', () => {
  let fixture: ComponentFixture<StorageNoticeComponent>;

  const notice = (): HTMLElement | null => {
    fixture.detectChanges();
    return fixture.nativeElement.querySelector('[data-testid="storage-notice"]');
  };

  function failWrites(): void {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
  }

  beforeEach(() => {
    localStorage.clear();
    writeItem('probe', 'ok'); // start from a working storage in every test
    fixture = TestBed.createComponent(StorageNoticeComponent);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    writeItem('probe', 'ok');
  });

  it('shows nothing while saving works', () => {
    writeItem('key', 'value');
    expect(notice()).toBeNull();
  });

  it('appears when a write fails, says what is at stake and is announced politely', () => {
    failWrites();
    writeItem('key', 'value');

    expect(notice()?.textContent).toContain("can't be saved on this device");
    expect(notice()?.textContent).toContain('reload');
    expect(notice()?.getAttribute('role')).toBe('status');
  });

  it('disappears once a write succeeds again', () => {
    failWrites();
    writeItem('key', 'value');
    expect(notice()).toBeTruthy();

    vi.restoreAllMocks();
    writeItem('key', 'value');
    expect(notice()).toBeNull();
  });

  it('only a failed write counts: reading and removing never raise it', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked'); });
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => { throw new Error('blocked'); });

    expect(readItem('key')).toBeNull();
    removeItem('key');

    expect(notice()).toBeNull();
  });

  it('reading or removing does not hide a notice that is still true', () => {
    failWrites();
    writeItem('key', 'value');
    readItem('key');
    removeItem('key');
    expect(notice()).toBeTruthy();
  });
});
