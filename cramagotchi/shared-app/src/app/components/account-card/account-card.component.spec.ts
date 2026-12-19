import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { signal } from '@angular/core';
import { AccountCardComponent } from './account-card.component';
import { SessionStoreService, type AccountSession, type AuthFailure } from '../../session-store.service';
import { SyncService, type SyncStatus } from '../../sync.service';

/**
 * TDD Test Suite for the account card (phase 3 milestone 5, plan items
 * 12/13/14, docs/PHASE3-ACCOUNTS-SYNC.md). Written FIRST.
 *
 * Contract under test (UI level — SessionStore/SyncService are overridden,
 * the specs never touch the network):
 * - The header holds one small button; the form, the signed-in details and
 *   every prompt open in a popup over the page (see "popup" below).
 * - Signed OUT: a compact username+password form with Sign in / Create
 *   account actions. A failed auth shows the matching inline message
 *   (account-error) and stays signed out — never console noise.
 * - Signed IN: the username display, the sync status chip mirroring the
 *   SyncService status signal (text + colour class), and a Sign out button
 *   that only clears the session — the local save is never wiped.
 * - Adopt-server-state confirmation (item 14): signing in on a device with
 *   a local save while the server already owns a checkpoint/events shows
 *   the adopt prompt and does NOT complete the sign-in until confirmed.
 *   Confirm commits the session so SyncService's existing adopt path runs.
 *   "Keep local save" first warns that the account's progress will be lost:
 *   accepting overwrites the account with this device's save, declining
 *   aborts the sign-in entirely (stays signed out, nothing changed). No conflict (fresh account / no local save) signs in
 *   directly with no prompt.
 */

const SESSION: AccountSession = { token: 'tok-1', userId: 'u-1', username: 'ada' };

/** Mocks for the two services the card wraps; both are pure signals+vi.fn. */
function makeMocks() {
  const sessions = {
    session: signal<AccountSession | null>(null),
    lastAuthFailure: signal<AuthFailure | null>(null),
    authenticate: vi.fn(async (_u: string, _p: string, _mode: 'login' | 'register'): Promise<AccountSession | null> => null),
    commitSession: vi.fn((s: AccountSession) => sessions.session.set(s)),
    discard: vi.fn(),
    logout: vi.fn(() => sessions.session.set(null)),
  };
  const sync = {
    status: signal<SyncStatus>('OFFLINE'),
    serverHasState: vi.fn(async (_token: string): Promise<boolean | null> => false),
    hasLocalSave: vi.fn((): boolean => false),
    replaceAccountState: vi.fn(async (_session: AccountSession): Promise<boolean> => true),
  };
  return { sessions, sync };
}

describe('AccountCardComponent', () => {
  let fixture: ComponentFixture<AccountCardComponent>;
  let sessions: ReturnType<typeof makeMocks>['sessions'];
  let sync: ReturnType<typeof makeMocks>['sync'];

  /** The form and the prompts live in a popup behind one header button. */
  function openPopup(): void {
    if (!fixture.nativeElement.querySelector('[data-testid="account-popup"]')) click('account-button');
    fixture.detectChanges();
  }

  /** Typing into a field the way a user would (input event, then CD). */
  function type(testId: string, value: string): void {
    openPopup();
    const input = fixture.nativeElement.querySelector(`[data-testid="${testId}"]`) as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  function click(testId: string): void {
    (fixture.nativeElement.querySelector(`[data-testid="${testId}"]`) as HTMLButtonElement).click();
  }

  /** Lets the async submit settle, then flushes change detection. */
  async function settle(): Promise<void> {
    await new Promise(r => setTimeout(r));
    await new Promise(r => setTimeout(r));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    localStorage.clear();
    ({ sessions, sync } = makeMocks());

    await TestBed
      .configureTestingModule({
        imports: [AccountCardComponent],
      })
      .overrideProvider(SessionStoreService, { useValue: sessions as unknown as SessionStoreService })
      .overrideProvider(SyncService, { useValue: sync as unknown as SyncService })
      .compileComponents();

    fixture = TestBed.createComponent(AccountCardComponent);
  });

  // ── plan item 12: signed-out form + auth error messages ──

  it('signed out renders the username/password form with both actions', async () => {
    await fixture.whenStable();
    fixture.detectChanges();
    openPopup();

    expect(fixture.nativeElement.querySelector('[data-testid="account-card"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-input"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[data-testid="account-password-input"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[data-testid="account-signin-button"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[data-testid="account-signup-button"]')).toBeTruthy();
    // Nothing of the signed-in view leaks through.
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-display"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('[data-testid="sync-chip"]')).toBeNull();
  });

  it('sign-in calls the store, then shows the username display and the sync chip', async () => {
    sessions.authenticate.mockResolvedValueOnce(SESSION);
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'lovelace');
    click('account-signin-button');
    await settle();

    expect(sessions.authenticate).toHaveBeenCalledWith('ada', 'lovelace', 'login');
    expect(sessions.commitSession).toHaveBeenCalledWith(SESSION);
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-display"]')?.textContent)
      .toContain('ada');
    openPopup();
    expect(fixture.nativeElement.querySelector('[data-testid="sync-chip"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[data-testid="account-error"]')).toBeNull();
  });

  it('create account calls the store with the register mode', async () => {
    sessions.authenticate.mockResolvedValueOnce(SESSION);
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'grace');
    type('account-password-input', 'hopper');
    click('account-signup-button');
    await settle();

    expect(sessions.authenticate).toHaveBeenCalledWith('grace', 'hopper', 'register');
    expect(sessions.commitSession).toHaveBeenCalledWith(SESSION);
  });

  it('a 401 sign-in shows the wrong-credentials message and stays signed out', async () => {
    sessions.authenticate.mockResolvedValueOnce(null);
    sessions.lastAuthFailure.set('unauthorized');
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'wrong');
    click('account-signin-button');
    await settle();

    const error = fixture.nativeElement.querySelector('[data-testid="account-error"]');
    expect(error?.textContent).toContain('Wrong username or password.');
    expect(sessions.commitSession).not.toHaveBeenCalled();
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-display"]')).toBeNull();
  });

  it('a 409 shows the username-taken message', async () => {
    sessions.authenticate.mockResolvedValueOnce(null);
    sessions.lastAuthFailure.set('conflict');
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'lovelace');
    click('account-signup-button');
    await settle();

    expect(fixture.nativeElement.querySelector('[data-testid="account-error"]')?.textContent)
      .toContain('That username is taken.');
    expect(sessions.commitSession).not.toHaveBeenCalled();
  });

  it('a 400 shows the rules message', async () => {
    sessions.authenticate.mockResolvedValueOnce(null);
    sessions.lastAuthFailure.set('bad-request');
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'a');
    type('account-password-input', 'x');
    click('account-signup-button');
    await settle();

    expect(fixture.nativeElement.querySelector('[data-testid="account-error"]')?.textContent)
      .toContain('Check the username and password rules.');
  });

  it('an unreachable server shows the retry-able message', async () => {
    sessions.authenticate.mockResolvedValueOnce(null);
    sessions.lastAuthFailure.set('unreachable');
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'lovelace');
    click('account-signin-button');
    await settle();

    expect(fixture.nativeElement.querySelector('[data-testid="account-error"]')?.textContent)
      .toContain('Could not reach the server.');
  });

  it('too many attempts asks the user to wait', async () => {
    sessions.authenticate.mockResolvedValueOnce(null);
    sessions.lastAuthFailure.set('rate-limited');
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'lovelace');
    click('account-signin-button');
    await settle();

    expect(fixture.nativeElement.querySelector('[data-testid="account-error"]')?.textContent)
      .toContain('Too many attempts. Try again later.');
  });

  // ── a failed attempt says what failed, why, and what to do ──

  describe('failure messages', () => {
    const errorText = (): string =>
      fixture.nativeElement.querySelector('[data-testid="account-error"]')?.textContent ?? '';

    async function attempt(
      button: 'account-signin-button' | 'account-signup-button', failure: AuthFailure
    ): Promise<void> {
      sessions.authenticate.mockResolvedValueOnce(null);
      sessions.lastAuthFailure.set(failure);
      fixture.detectChanges();
      type('account-username-input', 'ada');
      type('account-password-input', 'lovelace');
      click(button);
      await settle();
    }

    it.each<AuthFailure>(['unauthorized', 'rate-limited', 'unreachable'])(
      'a failed sign-in (%s) starts with "Sign-in failed."', async (failure) => {
        await attempt('account-signin-button', failure);
        expect(errorText().trim()).toMatch(/^Sign-in failed\./);
      });

    it.each<AuthFailure>(['conflict', 'bad-request', 'rate-limited', 'unreachable'])(
      'a failed sign-up (%s) starts with "Account not created."', async (failure) => {
        await attempt('account-signup-button', failure);
        expect(errorText().trim()).toMatch(/^Account not created\./);
      });

    it('an unreachable server reassures that local progress is safe', async () => {
      await attempt('account-signin-button', 'unreachable');
      expect(errorText()).toContain('Try again later.');
      expect(errorText()).toContain('Your progress on this device is safe.');
    });

    it('a rejected sign-up spells out the rules', async () => {
      await attempt('account-signup-button', 'bad-request');
      expect(errorText()).toContain('3 to 32');
      expect(errorText()).toContain('at least 8 characters');
    });

    it('also reports a failure when the server drops out after accepting the password', async () => {
      sessions.authenticate.mockResolvedValueOnce(SESSION);
      sync.hasLocalSave.mockReturnValue(true);
      sync.serverHasState.mockResolvedValueOnce(null);
      fixture.detectChanges();
      type('account-username-input', 'ada');
      type('account-password-input', 'lovelace');
      click('account-signin-button');
      await settle();

      expect(errorText().trim()).toMatch(/^Sign-in failed\./);
    });

    it.each([['', 'lovelace'], ['ada', ''], ['   ', 'lovelace']])(
      'asks for both fields without calling the server (username "%s", password "%s")',
      async (username, password) => {
        fixture.detectChanges();
        type('account-username-input', username);
        type('account-password-input', password);
        click('account-signin-button');
        await settle();

        expect(errorText()).toContain('Enter a username and a password.');
        expect(sessions.authenticate).not.toHaveBeenCalled();
      });
  });

  // ── plan item 13: signed-in card, sync chip, sign-out ────

  it('sign-out calls the store, returns to the form, and never wipes the local save', async () => {
    sessions.session.set(SESSION); // restored session (page reload)
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-testid="account-username-display"]')?.textContent)
      .toContain('ada');

    openPopup();
    click('account-signout-button');
    await settle();

    expect(sessions.logout).toHaveBeenCalledTimes(1);
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-display"]')).toBeNull();
    openPopup();
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-input"]')).toBeTruthy();
    // Sign-out keeps local progress: the card has no destructive call to
    // make and the store/sync state are left exactly as they were.
    expect(sync.hasLocalSave).not.toHaveBeenCalled();
  });

  it('the sync chip mirrors the SyncService status signal (text + colour class)', async () => {
    sessions.session.set(SESSION);
    sync.status.set('OFFLINE');
    await fixture.whenStable();
    fixture.detectChanges();
    openPopup();

    const chip = () => fixture.nativeElement.querySelector('[data-testid="sync-chip"]') as HTMLElement;
    expect(chip().textContent).toContain('OFFLINE');
    expect(chip().classList.contains('sync-chip-offline')).toBe(true);

    sync.status.set('SYNCING');
    fixture.detectChanges();
    expect(chip().textContent).toContain('SYNCING');
    expect(chip().classList.contains('sync-chip-syncing')).toBe(true);

    sync.status.set('LIVE');
    fixture.detectChanges();
    expect(chip().textContent).toContain('LIVE');
    expect(chip().classList.contains('sync-chip-live')).toBe(true);
  });

  // ── plan item 14: adopt-server-state confirmation ─────────

  it('signing in over a local save with server state asks before adopting', async () => {
    sync.hasLocalSave.mockReturnValue(true);
    sync.serverHasState.mockResolvedValue(true);
    sessions.authenticate.mockResolvedValueOnce(SESSION);
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'lovelace');
    click('account-signin-button');
    await settle();

    // The prompt is up and the sign-in has NOT completed.
    expect(fixture.nativeElement.querySelector('[data-testid="adopt-prompt"]')).toBeTruthy();
    expect(sessions.commitSession).not.toHaveBeenCalled();
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-display"]')).toBeNull();
  });

  it('adopt-confirm completes the sign-in so the server state is adopted', async () => {
    sync.hasLocalSave.mockReturnValue(true);
    sync.serverHasState.mockResolvedValue(true);
    sessions.authenticate.mockResolvedValueOnce(SESSION);
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'lovelace');
    click('account-signin-button');
    await settle();

    click('adopt-confirm-button');
    await settle();

    // Committing the session is what arms SyncService's existing adopt path.
    expect(sessions.commitSession).toHaveBeenCalledWith(SESSION);
    expect(fixture.nativeElement.querySelector('[data-testid="adopt-prompt"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-display"]')?.textContent)
      .toContain('ada');
  });

  describe('keeping the local save', () => {
    const $ = <T extends HTMLElement>(testId: string): T | null =>
      fixture.nativeElement.querySelector(`[data-testid="${testId}"]`);

    /** Signs in over a conflict and chooses "Keep local save". */
    async function keepLocalSave(): Promise<void> {
      sync.hasLocalSave.mockReturnValue(true);
      sync.serverHasState.mockResolvedValue(true);
      sessions.authenticate.mockResolvedValueOnce(SESSION);
      await fixture.whenStable();
      fixture.detectChanges();
      type('account-username-input', 'ada');
      type('account-password-input', 'lovelace');
      click('account-signin-button');
      await settle();
      click('adopt-keep-local-button');
      await settle();
    }

    it('warns that the account data will be lost, and changes nothing yet', async () => {
      await keepLocalSave();

      const warning = $('overwrite-prompt');
      expect(warning?.getAttribute('role')).toBe('alertdialog');
      expect(warning?.textContent).toContain('ada');
      expect(warning?.textContent).toContain('permanently delete');
      expect(warning?.textContent).toContain('on all devices');
      expect(warning?.textContent).toContain('cannot be undone');
      expect($('adopt-prompt')).toBeNull();
      expect(sync.replaceAccountState).not.toHaveBeenCalled();
      expect(sessions.commitSession).not.toHaveBeenCalled();
    });

    it('accepting overwrites the account first, then signs in', async () => {
      await keepLocalSave();
      click('overwrite-confirm-button');
      await settle();

      expect(sync.replaceAccountState).toHaveBeenCalledExactlyOnceWith(SESSION);
      expect(sessions.commitSession).toHaveBeenCalledWith(SESSION);
      expect(sync.replaceAccountState.mock.invocationCallOrder[0])
        .toBeLessThan(sessions.commitSession.mock.invocationCallOrder[0]);
      expect($('account-username-display')?.textContent).toContain('ada');
    });

    it('declining cancels the sign-in: signed out, nothing changed', async () => {
      await keepLocalSave();
      click('overwrite-cancel-button');
      await settle();

      expect(sync.replaceAccountState).not.toHaveBeenCalled();
      expect(sessions.commitSession).not.toHaveBeenCalled();
      expect(sessions.discard).toHaveBeenCalledWith(SESSION);
      expect(sessions.session()).toBeNull();
      expect($('overwrite-prompt')).toBeNull();
      expect($('account-username-input')).toBeTruthy();
    });

    it('a failed overwrite says so and does not sign in', async () => {
      sync.replaceAccountState.mockResolvedValueOnce(false);
      await keepLocalSave();
      click('overwrite-confirm-button');
      await settle();

      expect(sessions.commitSession).not.toHaveBeenCalled(); // would adopt the account instead
      expect(sessions.discard).toHaveBeenCalledWith(SESSION);
      expect($('account-error')?.textContent?.trim()).toMatch(/^Sign-in failed\./);
      expect($('account-error')?.textContent).toContain('Your progress on this device is safe.');
    });

    it('cannot be confirmed twice or cancelled while overwriting', async () => {
      sync.replaceAccountState.mockImplementationOnce(() => new Promise(() => {}));
      await keepLocalSave();
      click('overwrite-confirm-button');
      fixture.detectChanges();

      expect($<HTMLButtonElement>('overwrite-confirm-button')!.disabled).toBe(true);
      expect($<HTMLButtonElement>('overwrite-cancel-button')!.disabled).toBe(true);
    });
  });

  it('a fresh account (no server state) signs in directly with no prompt', async () => {
    sync.hasLocalSave.mockReturnValue(true);
    sync.serverHasState.mockResolvedValue(false);
    sessions.authenticate.mockResolvedValueOnce(SESSION);
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'lovelace');
    click('account-signin-button');
    await settle();

    expect(fixture.nativeElement.querySelector('[data-testid="adopt-prompt"]')).toBeNull();
    expect(sessions.commitSession).toHaveBeenCalledWith(SESSION);
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-display"]')?.textContent)
      .toContain('ada');
  });

  it('aborts the sign-in when the server cannot say whether it has state', async () => {
    sync.hasLocalSave.mockReturnValue(true);
    sync.serverHasState.mockResolvedValue(null); // probe failed after the login
    sessions.authenticate.mockResolvedValueOnce(SESSION);
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'lovelace');
    click('account-signin-button');
    await settle();

    // Committing here could replace the local save without consent.
    expect(sessions.commitSession).not.toHaveBeenCalled();
    expect(sessions.discard).toHaveBeenCalledWith(SESSION);
    expect(fixture.nativeElement.querySelector('[data-testid="account-error"]')?.textContent)
      .toContain('Could not reach the server.');
  });

  it('a device with no local save adopts the server state without a prompt', async () => {
    sync.hasLocalSave.mockReturnValue(false);
    sync.serverHasState.mockResolvedValue(true);
    sessions.authenticate.mockResolvedValueOnce(SESSION);
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'lovelace');
    click('account-signin-button');
    await settle();

    expect(sync.serverHasState).not.toHaveBeenCalled(); // nothing to protect
    expect(fixture.nativeElement.querySelector('[data-testid="adopt-prompt"]')).toBeNull();
    expect(sessions.commitSession).toHaveBeenCalledWith(SESSION);
  });

  // ── the popup: one small header button, everything else on top ──

  describe('popup', () => {
    const $ = <T extends HTMLElement>(testId: string): T | null =>
      fixture.nativeElement.querySelector(`[data-testid="${testId}"]`);
    const isOpen = (): boolean => $('account-popup') !== null;
    const scrollLocked = (): boolean => document.documentElement.classList.contains('account-open');
    const escape = (): void => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      fixture.detectChanges();
    };
    const press = (testId: string): void => {
      click(testId);
      fixture.detectChanges();
    };

    /** Focus only works on elements that are part of the page. */
    beforeEach(() => {
      document.body.appendChild(fixture.nativeElement);
      fixture.detectChanges();
    });
    afterEach(() => {
      fixture.destroy();
      document.documentElement.classList.remove('account-open');
    });

    /** Signs in as far as the question which save to keep. */
    async function reachAdoptPrompt(): Promise<void> {
      sync.hasLocalSave.mockReturnValue(true);
      sync.serverHasState.mockResolvedValue(true);
      sessions.authenticate.mockResolvedValueOnce(SESSION);
      type('account-username-input', 'ada');
      type('account-password-input', 'lovelace');
      click('account-signin-button');
      await settle();
    }

    it('starts closed: the header only holds one "Sign in" button', () => {
      expect($('account-button')?.textContent?.trim()).toBe('Sign in');
      expect($('account-button')?.getAttribute('aria-haspopup')).toBe('dialog');
      expect($('account-button')?.getAttribute('aria-expanded')).toBe('false');
      expect(isOpen()).toBe(false);
      expect($('account-username-input')).toBeNull();
      expect(scrollLocked()).toBe(false);
    });

    it('opens as a dialog over a backdrop, locks the page and focuses the username', async () => {
      press('account-button');
      await settle();

      expect($('account-popup')?.getAttribute('role')).toBe('dialog');
      expect($('account-popup')?.getAttribute('aria-modal')).toBe('true');
      expect($('account-popup')?.getAttribute('aria-labelledby')).toBeTruthy();
      expect($('account-button')?.getAttribute('aria-expanded')).toBe('true');
      expect($('account-backdrop')).toBeTruthy();
      expect(scrollLocked()).toBe(true); // the stylesheet stops scrolling on phones
      expect(document.activeElement).toBe($('account-username-input'));
    });

    it.each<[string, () => void]>([
      ['the close button', () => press('account-close-button')],
      ['the backdrop', () => press('account-backdrop')],
      ['Escape', escape],
    ])('closes with %s, unlocks the page and returns focus to the button', async (_name, close) => {
      press('account-button');
      await settle();

      close();
      await settle();

      expect(isOpen()).toBe(false);
      expect(scrollLocked()).toBe(false);
      expect(document.activeElement).toBe($('account-button'));
    });

    it('keeps Tab inside the popup', async () => {
      press('account-button');
      await settle();
      const tab = (shiftKey: boolean): void => {
        document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true }));
      };
      const stops = [...$('account-popup')!.querySelectorAll<HTMLElement>('button, input')];

      stops[stops.length - 1].focus();
      tab(false);
      expect(document.activeElement).toBe(stops[0]);
      tab(true);
      expect(document.activeElement).toBe(stops[stops.length - 1]);
    });

    it('closes after signing in; the button then shows the username', async () => {
      sessions.authenticate.mockResolvedValueOnce(SESSION);
      type('account-username-input', 'ada');
      type('account-password-input', 'lovelace');
      click('account-signin-button');
      await settle();

      expect(isOpen()).toBe(false);
      expect(scrollLocked()).toBe(false);
      expect($('account-button')?.textContent).toContain('ada');
    });

    it('stays open with the message when signing in fails', async () => {
      sessions.lastAuthFailure.set('unauthorized');
      type('account-username-input', 'ada');
      type('account-password-input', 'wrong');
      click('account-signin-button');
      await settle();

      expect(isOpen()).toBe(true);
      expect($('account-error')).toBeTruthy();
    });

    it('forgets the password and the error when closed, but keeps the username', async () => {
      sessions.lastAuthFailure.set('unauthorized');
      type('account-username-input', 'ada');
      type('account-password-input', 'wrong');
      click('account-signin-button');
      await settle();

      press('account-close-button');
      press('account-button');

      expect($('account-error')).toBeNull();
      expect($<HTMLInputElement>('account-password-input')!.value).toBe('');
      expect($<HTMLInputElement>('account-username-input')!.value).toBe('ada');
    });

    it('shows the sync status on the button, so it is visible while closed', () => {
      sessions.session.set(SESSION);
      sync.status.set('LIVE');
      fixture.detectChanges();

      expect(isOpen()).toBe(false);
      expect($('account-sync-dot')?.classList.contains('sync-dot-live')).toBe(true);
      expect($('account-button')?.getAttribute('aria-label')).toBe('Account ada, sync live');

      sync.status.set('OFFLINE');
      fixture.detectChanges();
      expect($('account-sync-dot')?.classList.contains('sync-dot-offline')).toBe(true);
    });

    it('closes after signing out', async () => {
      sessions.session.set(SESSION);
      fixture.detectChanges();
      press('account-button');
      click('account-signout-button');
      await settle();

      expect(isOpen()).toBe(false);
      expect($('account-button')?.textContent?.trim()).toBe('Sign in');
    });

    it.each<[string, () => void]>([
      ['the close button', () => press('account-close-button')],
      ['Escape', escape],
    ])('closing the which-save question with %s cancels the sign-in', async (_name, close) => {
      await reachAdoptPrompt();
      expect(isOpen()).toBe(true);

      close();

      expect(isOpen()).toBe(false);
      expect(sessions.discard).toHaveBeenCalledWith(SESSION);
      expect(sessions.commitSession).not.toHaveBeenCalled();
      expect(sync.replaceAccountState).not.toHaveBeenCalled();
    });

    it('a stray backdrop click does not answer the which-save question', async () => {
      await reachAdoptPrompt();

      press('account-backdrop');

      expect(isOpen()).toBe(true);
      expect($('adopt-prompt')).toBeTruthy();
      expect(sessions.discard).not.toHaveBeenCalled();
    });

    it('cannot be closed while the account is being overwritten', async () => {
      sync.replaceAccountState.mockImplementationOnce(() => new Promise(() => {}));
      await reachAdoptPrompt();
      press('adopt-keep-local-button');
      press('overwrite-confirm-button');

      escape();
      press('account-backdrop');

      expect($<HTMLButtonElement>('account-close-button')!.disabled).toBe(true);
      expect(isOpen()).toBe(true);
    });

    it('closing while the server is still answering abandons that sign-in', async () => {
      let answer!: (session: AccountSession) => void;
      sessions.authenticate.mockImplementationOnce(() => new Promise(resolve => { answer = resolve; }));
      type('account-username-input', 'ada');
      type('account-password-input', 'lovelace');
      press('account-signin-button');

      press('account-close-button');
      answer(SESSION);
      await settle();

      expect(sessions.commitSession).not.toHaveBeenCalled();
      expect(sessions.discard).toHaveBeenCalledWith(SESSION);
      press('account-button');
      expect($<HTMLButtonElement>('account-signin-button')!.disabled).toBe(false);
    });

    it('releases the page when the card is destroyed while open', () => {
      press('account-button');
      fixture.destroy();
      expect(scrollLocked()).toBe(false);
    });
  });
});
