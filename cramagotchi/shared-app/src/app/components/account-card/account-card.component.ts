import { Component, DestroyRef, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { SessionStoreService, type AccountSession, type AuthFailure, type AuthMode } from '../../session-store.service';
import { SyncService } from '../../sync.service';

/** What did not happen; every failure message starts with this. */
const ATTEMPT_FAILED: Record<AuthMode, string> = {
  'login': 'Sign-in failed.',
  'register': 'Account not created.',
};

/** Auth failure → why, and what to do about it. Never console noise. */
const AUTH_ERROR_MESSAGES: Record<AuthFailure, string> = {
  'unauthorized': 'Wrong username or password.',
  'conflict': 'That username is taken.',
  'bad-request': 'Check the username and password rules. Username: 3 to 32 letters, numbers, - or _. '
    + 'Password: at least 8 characters.',
  'rate-limited': 'Too many attempts. Try again later.',
  'unreachable': 'Could not reach the server. Try again later. Your progress on this device is safe.',
};

/** On <html> while the popup is open; styles.css then stops phone scrolling. */
const OPEN_CLASS = 'account-open';

/**
 * The account card (phase 3 milestone 5, plan items 12/13/14,
 * docs/PHASE3-ACCOUNTS-SYNC.md). One small header button that wraps the
 * SessionStore and the SyncService — it holds no game state of its own.
 * Everything below opens in a popup over the page, so the header never
 * changes size. On phones the popup covers the page and blocks it.
 *
 * Signed out: username + password with Sign in / Create account. A failure
 * says what failed (ATTEMPT_FAILED) and why (AUTH_ERROR_MESSAGES).
 *
 * Signed in: the username, the sync status chip (OFFLINE muted / SYNCING
 * accent / LIVE green) and Sign out. Sign out only clears the session —
 * the local save is NEVER wiped; the SyncService's session effect does
 * the teardown and leaves the status OFFLINE.
 *
 * Adopt-server-state confirmation (plan item 14): the card authenticates
 * WITHOUT committing first (SessionStore.authenticate). If this device
 * has a local save AND the server already owns a checkpoint/events, the
 * sign-in pauses at the adopt prompt:
 *   - Confirm → the session is committed, which arms the SyncService's
 *     existing boot/adopt path (server state becomes canonical).
 *   - Keep local save → a second warning, because it deletes the account's
 *     progress. Accepting overwrites the account with the local save and
 *     then signs in. Declining ABORTS THE SIGN-IN ENTIRELY: the session is
 *     never committed, the minted token is discarded server-side, and
 *     neither save changes.
 * A fresh account (no server state) or a device without a local save
 * commits immediately — no prompt, no adoption question.
 */
@Component({
  selector: 'app-account-card',
  standalone: true,
  host: { '(document:keydown)': 'onKeydown($event)' },
  templateUrl: './account-card.component.html',
  styleUrl: './account-card.component.css',
})
export class AccountCardComponent {
  private readonly sessions = inject(SessionStoreService);
  private readonly sync = inject(SyncService);

  /** The signed-in session (or null) — straight from the store. */
  readonly session = this.sessions.session;

  /** Sync lifecycle state — straight from the SyncService. */
  readonly status = this.sync.status;

  readonly username = signal('');
  readonly password = signal('');
  readonly error = signal<string | null>(null);
  readonly busy = signal(false);

  /**
   * A minted-but-uncommitted session waiting on the adopt decision
   * (plan item 14). Non-null ⇒ the prompt replaces the signed-out form.
   */
  readonly pendingAdoption = signal<AccountSession | null>(null);

  /** The user chose "Keep local save" and is being warned about the cost. */
  readonly confirmingOverwrite = signal(false);

  readonly open = signal(false);

  /** An overwrite is under way: the one moment the popup must stay. */
  readonly overwriting = computed(() => this.busy() && this.pendingAdoption() !== null);

  readonly buttonLabel = computed(() => {
    const session = this.session();
    return session ? `Account ${session.username}, sync ${this.status().toLowerCase()}` : null;
  });

  private readonly opener = viewChild.required<ElementRef<HTMLElement>>('opener');
  private readonly popup = viewChild<ElementRef<HTMLElement>>('popup');

  /** Where the keyboard starts in whatever the popup shows. */
  private readonly start = viewChild<ElementRef<HTMLElement>>('start');

  /** Goes up when the popup closes, so a late server answer is ignored. */
  private attempt = 0;

  constructor() {
    effect(() => this.start()?.nativeElement.focus({ preventScroll: true }));
    inject(DestroyRef).onDestroy(() => this.lockPage(false));
  }

  openPopup(): void {
    this.open.set(true);
    this.lockPage(true);
  }

  /** Closing gives up on an unfinished sign-in; neither save changes. */
  close(): void {
    if (!this.open() || this.overwriting()) return;
    this.attempt += 1;
    this.busy.set(false);
    this.cancelSignIn();
    this.password.set('');
    this.error.set(null);
    this.open.set(false);
    this.lockPage(false);
    this.opener().nativeElement.focus({ preventScroll: true });
  }

  /** A stray click must not answer the question which save to keep. */
  onBackdrop(): void {
    if (!this.pendingAdoption()) this.close();
  }

  onKeydown(event: KeyboardEvent): void {
    if (!this.open()) return;
    if (event.key === 'Escape') this.close();
    else if (event.key === 'Tab') this.keepTabInside(event);
  }

  private keepTabInside(event: KeyboardEvent): void {
    const stops = [...this.popup()!.nativeElement.querySelectorAll<HTMLElement>(
      'button:not(:disabled), input:not(:disabled)'
    )];
    const at = stops.indexOf(document.activeElement as HTMLElement);
    const leaving = event.shiftKey ? at <= 0 : at === -1 || at === stops.length - 1;
    if (!leaving) return;
    event.preventDefault();
    stops[event.shiftKey ? stops.length - 1 : 0]?.focus();
  }

  private lockPage(locked: boolean): void {
    document.documentElement.classList.toggle(OPEN_CLASS, locked);
  }

  /** The session is final: sign in and get out of the way. */
  private commit(session: AccountSession): void {
    this.busy.set(false);
    this.pendingAdoption.set(null);
    this.sessions.commitSession(session);
    this.close();
  }

  onUsername(event: Event): void {
    this.username.set((event.target as HTMLInputElement).value);
  }

  onPassword(event: Event): void {
    this.password.set((event.target as HTMLInputElement).value);
  }

  async signIn(): Promise<void> {
    await this.submit('login');
  }

  async signUp(): Promise<void> {
    await this.submit('register');
  }

  /**
   * Adopt confirmed: commit the session. Only NOW does the sync loop boot,
   * running its existing adopt path — the overwrite the user just allowed.
   */
  confirmAdoption(): void {
    const pending = this.pendingAdoption();
    if (!pending) return;
    this.commit(pending);
  }

  /**
   * Overwrite accepted: the account takes this device's save, and only then
   * the session is committed. On failure it must not be: the sync loop
   * would replace the local save with the account's.
   */
  async confirmOverwrite(): Promise<void> {
    const pending = this.pendingAdoption();
    if (!pending || this.busy()) return;
    this.busy.set(true);
    try {
      if (await this.sync.replaceAccountState(pending)) {
        this.commit(pending);
      } else {
        this.cancelSignIn();
        this.showFailure('login', 'unreachable');
      }
      this.confirmingOverwrite.set(false);
    } finally {
      this.busy.set(false);
    }
  }

  /**
   * Overwrite declined: the sign-in aborts entirely. The session is never
   * committed (nothing boots, nothing adopts, both saves are untouched) and
   * the minted token is invalidated server-side.
   */
  cancelSignIn(): void {
    const pending = this.pendingAdoption();
    if (!pending) return;
    this.pendingAdoption.set(null);
    this.confirmingOverwrite.set(false);
    this.sessions.discard(pending);
  }

  private showFailure(mode: AuthMode, failure: AuthFailure): void {
    this.error.set(`${ATTEMPT_FAILED[mode]} ${AUTH_ERROR_MESSAGES[failure]}`);
  }

  /**
   * Sign out: clears the session only. The local save is never wiped, and
   * the SyncService's session effect performs the teardown (status OFFLINE).
   */
  signOut(): void {
    this.sessions.logout();
    this.close();
  }

  private async submit(mode: AuthMode): Promise<void> {
    if (this.busy() || this.pendingAdoption()) return;
    const username = this.username().trim();
    if (!username || !this.password()) {
      this.error.set('Enter a username and a password.');
      return;
    }
    this.error.set(null);
    this.busy.set(true);
    const attempt = this.attempt;
    try {
      const session = await this.sessions.authenticate(username, this.password(), mode);
      if (attempt !== this.attempt) {
        if (session) this.sessions.discard(session);
        return;
      }
      if (!session) {
        this.showFailure(mode, this.sessions.lastAuthFailure() ?? 'unreachable');
        return;
      }

      // Plan item 14: a local save about to be replaced needs consent.
      const conflict = this.sync.hasLocalSave()
        && await this.sync.serverHasState(session.token);
      if (attempt !== this.attempt) {
        this.sessions.discard(session);
        return;
      }
      if (conflict === null) {
        this.sessions.discard(session); // unknown: never risk the save unasked
        this.showFailure(mode, 'unreachable');
        return;
      }
      if (conflict) {
        this.pendingAdoption.set(session);
        return;
      }

      // No conflict (fresh account, or no local save to protect): in.
      this.commit(session);
    } finally {
      if (attempt === this.attempt) this.busy.set(false);
    }
  }
}
