import { Component, inject, signal } from '@angular/core';
import { SessionStoreService, type AccountSession, type AuthFailure, type AuthMode } from '../../session-store.service';
import { SyncService } from '../../sync.service';

/** Auth failure → the one inline message the user sees. Never console noise. */
const AUTH_ERROR_MESSAGES: Record<AuthFailure, string> = {
  'unauthorized': 'Wrong username or password.',
  'conflict': 'That username is taken.',
  'bad-request': 'Check the username and password rules.',
  'rate-limited': 'Too many attempts. Try again later.',
  'unreachable': 'Could not reach the server.',
};

/**
 * The account card (phase 3 milestone 5, plan items 12/13/14,
 * docs/PHASE3-ACCOUNTS-SYNC.md). A compact header control that wraps the
 * SessionStore and the SyncService — it holds no game state of its own.
 *
 * Signed out: username + password with Sign in / Create account. Auth
 * failures map onto one inline message each (see AUTH_ERROR_MESSAGES).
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
 *   - Cancel → the sign-in is ABORTED ENTIRELY (the chosen, safer
 *     semantics): the session is never committed, the minted token is
 *     discarded server-side, and the local save stays untouched.
 * A fresh account (no server state) or a device without a local save
 * commits immediately — no prompt, no adoption question.
 */
@Component({
  selector: 'app-account-card',
  standalone: true,
  template: `
    <div class="account-card" data-testid="account-card">
      @if (session(); as current) {
        <span class="account-name" data-testid="account-username-display">{{ current.username }}</span>
        <span
          class="sync-chip"
          data-testid="sync-chip"
          role="status"
          [class.sync-chip-offline]="status() === 'OFFLINE'"
          [class.sync-chip-syncing]="status() === 'SYNCING'"
          [class.sync-chip-live]="status() === 'LIVE'"
        >{{ status() }}</span>
        <button type="button" class="account-action" data-testid="account-signout-button" (click)="signOut()">
          Sign out
        </button>
      } @else if (pendingAdoption(); as pending) {
        <div class="adopt-panel" data-testid="adopt-prompt" role="alertdialog" aria-labelledby="adopt-prompt-text">
          <p id="adopt-prompt-text" class="adopt-text">
            The server already has progress for <strong>{{ pending.username }}</strong>.
            Adopt it and replace the local save on this device?
          </p>
          <div class="adopt-actions">
            <button type="button" class="account-action" data-testid="adopt-confirm-button" (click)="confirmAdoption()">
              Adopt server progress
            </button>
            <button type="button" class="account-action account-action-muted" data-testid="adopt-cancel-button" (click)="cancelAdoption()">
              Keep local save
            </button>
          </div>
        </div>
      } @else {
        @if (error(); as message) {
          <p class="account-error" data-testid="account-error" role="alert">{{ message }}</p>
        }
        <input
          class="account-field"
          data-testid="account-username-input"
          type="text"
          autocomplete="username"
          placeholder="Username"
          [value]="username()"
          (input)="onUsername($event)"
        />
        <input
          class="account-field"
          data-testid="account-password-input"
          type="password"
          autocomplete="current-password"
          placeholder="Password"
          [value]="password()"
          (input)="onPassword($event)"
          (keydown.enter)="signIn()"
        />
        <div class="account-actions">
          <button
            type="button"
            class="account-action"
            data-testid="account-signin-button"
            [disabled]="busy()"
            (click)="signIn()"
          >Sign in</button>
          <button
            type="button"
            class="account-action account-action-muted"
            data-testid="account-signup-button"
            [disabled]="busy()"
            (click)="signUp()"
          >Create account</button>
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        min-width: 0;
      }

      .account-card {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-2xs) var(--space-xs);
        min-width: 0;
      }

      .account-name {
        max-width: 9rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: var(--text-sm);
        font-weight: var(--weight-semibold);
        color: var(--color-text-primary);
      }

      /* Sync status chip: text mirrors the SyncService status signal,
         the modifier carries the colour (existing palette tokens only). */
      .sync-chip {
        padding: 0 var(--space-sm);
        border-radius: var(--radius-pill);
        font-size: var(--text-xs);
        font-weight: var(--weight-bold);
        letter-spacing: 0.04em;
        line-height: 1.6;
        white-space: nowrap;
      }

      .sync-chip-offline {
        color: var(--color-text-muted);
        background: var(--color-surface-recessed);
      }

      .sync-chip-syncing {
        color: var(--color-accent-snack);
        background: var(--tag-ochre-bg);
      }

      .sync-chip-live {
        color: var(--color-sage-base);
        background: var(--tag-sage-bg);
      }

      .account-field {
        width: 8.5rem;
        min-width: 0;
        padding: var(--space-2xs) var(--space-sm);
        border: 1px solid var(--color-border-subtle);
        border-radius: var(--radius-field);
        background: var(--color-surface-elevated);
        color: var(--color-text-primary);
        font-family: inherit;
        font-size: var(--text-sm);
        box-shadow: var(--shadow-inset-recessed);
      }

      .account-actions,
      .adopt-actions {
        display: inline-flex;
        gap: var(--space-2xs);
      }

      .account-action {
        appearance: none;
        border: none;
        padding: var(--space-2xs) var(--space-sm);
        border-radius: var(--radius-pill);
        background: var(--color-espresso-dark);
        color: var(--color-surface-elevated);
        font-family: inherit;
        font-size: var(--text-xs);
        font-weight: var(--weight-semibold);
        white-space: nowrap;
        cursor: pointer;
      }

      .account-action:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .account-action-muted {
        background: var(--color-surface-recessed);
        color: var(--color-text-muted);
      }

      .account-error {
        flex-basis: 100%;
        margin: 0;
        font-size: var(--text-xs);
        font-weight: var(--weight-medium);
        color: var(--color-status-hungry);
      }

      .adopt-panel {
        display: flex;
        flex-direction: column;
        gap: var(--space-2xs);
        max-width: 16rem;
        padding: var(--space-xs) var(--space-sm);
        border: 1px solid var(--color-border-subtle);
        border-radius: var(--radius-md);
        background: var(--color-surface-elevated);
        box-shadow: var(--shadow-diffuse-sm);
      }

      .adopt-text {
        margin: 0;
        font-size: var(--text-xs);
        color: var(--color-text-primary);
      }
    `,
  ],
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
    this.pendingAdoption.set(null);
    this.sessions.commitSession(pending);
  }

  /**
   * Adopt cancelled — SAFER SEMANTICS: the sign-in aborts entirely. The
   * session is never committed (nothing boots, nothing adopts, the local
   * save is untouched) and the minted token is invalidated server-side.
   */
  cancelAdoption(): void {
    const pending = this.pendingAdoption();
    if (!pending) return;
    this.pendingAdoption.set(null);
    this.sessions.discard(pending);
  }

  /**
   * Sign out: clears the session only. The local save is never wiped, and
   * the SyncService's session effect performs the teardown (status OFFLINE).
   */
  signOut(): void {
    this.sessions.logout();
  }

  private async submit(mode: AuthMode): Promise<void> {
    if (this.busy() || this.pendingAdoption()) return;
    this.error.set(null);
    this.busy.set(true);
    try {
      const username = this.username().trim();
      const session = await this.sessions.authenticate(username, this.password(), mode);
      if (!session) {
        this.error.set(AUTH_ERROR_MESSAGES[this.sessions.lastAuthFailure() ?? 'unreachable']);
        return;
      }

      // Plan item 14: a local save about to be replaced needs consent.
      const conflict = this.sync.hasLocalSave()
        && await this.sync.serverHasState(session.token);
      if (conflict === null) {
        this.sessions.discard(session); // unknown: never risk the save unasked
        this.error.set(AUTH_ERROR_MESSAGES['unreachable']);
        return;
      }
      if (conflict) {
        this.pendingAdoption.set(session);
        return;
      }

      // No conflict (fresh account, or no local save to protect): in.
      this.sessions.commitSession(session);
    } finally {
      this.busy.set(false);
    }
  }
}
