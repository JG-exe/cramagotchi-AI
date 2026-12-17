import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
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
 * - Signed OUT: a compact username+password form with Sign in / Create
 *   account actions. A failed auth shows the matching inline message
 *   (account-error) and stays signed out — never console noise.
 * - Signed IN: the username display, the sync status chip mirroring the
 *   SyncService status signal (text + colour class), and a Sign out button
 *   that only clears the session — the local save is never wiped.
 * - Adopt-server-state confirmation (item 14): signing in on a device with
 *   a local save while the server already owns a checkpoint/events shows
 *   the adopt prompt and does NOT complete the sign-in until confirmed.
 *   Cancel aborts the sign-in entirely (stays signed out, local save
 *   intact); confirm commits the session so SyncService's existing adopt
 *   path runs. No conflict (fresh account / no local save) signs in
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
  };
  return { sessions, sync };
}

describe('AccountCardComponent', () => {
  let fixture: ComponentFixture<AccountCardComponent>;
  let sessions: ReturnType<typeof makeMocks>['sessions'];
  let sync: ReturnType<typeof makeMocks>['sync'];

  /** Typing into a field the way a user would (input event, then CD). */
  function type(testId: string, value: string): void {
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

  // ── plan item 13: signed-in card, sync chip, sign-out ────

  it('sign-out calls the store, returns to the form, and never wipes the local save', async () => {
    sessions.session.set(SESSION); // restored session (page reload)
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-testid="account-username-display"]')?.textContent)
      .toContain('ada');

    click('account-signout-button');
    await settle();

    expect(sessions.logout).toHaveBeenCalledTimes(1);
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-display"]')).toBeNull();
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

  it('adopt-cancel aborts the sign-in entirely: signed out, local save intact', async () => {
    sync.hasLocalSave.mockReturnValue(true);
    sync.serverHasState.mockResolvedValue(true);
    sessions.authenticate.mockResolvedValueOnce(SESSION);
    await fixture.whenStable();
    fixture.detectChanges();

    type('account-username-input', 'ada');
    type('account-password-input', 'lovelace');
    click('account-signin-button');
    await settle();
    expect(fixture.nativeElement.querySelector('[data-testid="adopt-prompt"]')).toBeTruthy();

    click('adopt-cancel-button');
    await settle();

    // Cancel = abort: no commit, the minted token is discarded, and the
    // signed-out form is back with the local save untouched.
    expect(sessions.commitSession).not.toHaveBeenCalled();
    expect(sessions.discard).toHaveBeenCalledWith(SESSION);
    expect(sessions.session()).toBeNull();
    expect(fixture.nativeElement.querySelector('[data-testid="adopt-prompt"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('[data-testid="account-username-input"]')).toBeTruthy();
    expect(sync.hasLocalSave).toHaveBeenCalledTimes(1); // no further probing/wiping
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
});
