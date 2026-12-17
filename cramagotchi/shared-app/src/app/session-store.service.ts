import { Injectable, signal, inject } from '@angular/core';
import { SERVER_URL } from './server-url';

/** The account session as minted by the auth endpoints. */
export interface AccountSession {
  token: string;
  userId: string;
  username: string;
}

/** localStorage key holding the signed-in account session (milestone 4). */
export const SESSION_KEY = 'cramagotchi_session';

/** Which auth endpoint an [authenticate] call targets. */
export type AuthMode = 'login' | 'register';

/**
 * Why the last auth attempt failed (milestone 5): the account card maps
 * these to inline messages — never console noise. 'unreachable' covers
 * both a dead server and any unexpected status.
 */
export type AuthFailure = 'unauthorized' | 'conflict' | 'bad-request' | 'rate-limited' | 'unreachable';

/**
 * Holds the account session (docs/PHASE3-ACCOUNTS-SYNC.md): register/login/
 * logout against the auth endpoints, persisted in localStorage so a reload
 * stays signed in. The signal is the UI-facing source of truth.
 *
 * Signed-out state = no token. Failure is silent like FriendsApiService:
 * a rejected or unreachable auth call resolves to null and persists
 * nothing.
 */
@Injectable({ providedIn: 'root' })
export class SessionStoreService {
  baseUrl = inject(SERVER_URL);

  readonly session = signal<AccountSession | null>(this.loadPersisted());

  /**
   * Why the most recent auth attempt failed, or null after a success
   * (milestone 5). Read by the account card right after a null result.
   */
  readonly lastAuthFailure = signal<AuthFailure | null>(null);

  /**
   * Milestone 5: authenticates WITHOUT committing — no persist, no signal
   * set. The account card uses this so an adopt-server-state confirmation
   * (plan item 14) can happen between the server minting a session and
   * this device actually signing in. login/register below are the
   * authenticate+commit convenience pair.
   */
  async authenticate(username: string, password: string, mode: AuthMode): Promise<AccountSession | null> {
    const path = mode === 'register' ? '/auth/register' : '/auth/login';
    const expectedStatus = mode === 'register' ? 201 : 200;

    const response = await this.execute(fetch(this.baseUrl + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    }));
    if (!response) {
      this.lastAuthFailure.set('unreachable');
      return null;
    }
    if (response.status !== expectedStatus) {
      this.lastAuthFailure.set(this.classifyFailure(response.status));
      return null;
    }

    try {
      const parsed = JSON.parse(response.body) as Partial<AccountSession>;
      if (
        typeof parsed.token !== 'string' ||
        typeof parsed.userId !== 'string' ||
        typeof parsed.username !== 'string'
      ) {
        this.lastAuthFailure.set('unreachable');
        return null;
      }
      const session: AccountSession = {
        token: parsed.token,
        userId: parsed.userId,
        username: parsed.username,
      };
      this.lastAuthFailure.set(null);
      return session;
    } catch {
      this.lastAuthFailure.set('unreachable');
      return null;
    }
  }

  /** Commits a minted session: persists it and publishes the signal. */
  commitSession(session: AccountSession): void {
    this.persistSession(session);
    this.session.set(session);
  }

  /**
   * Milestone 5: best-effort invalidates a minted-but-uncommitted session
   * (the user cancelled the adopt-server-state prompt). Nothing is stored,
   * so there is nothing to clear — only the server token to burn.
   */
  discard(session: AccountSession): void {
    void this.execute(fetch(this.baseUrl + '/auth/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${session.token}` },
    }));
  }

  /** POST /auth/register → 201 {token,userId,username}. Null on failure. */
  async register(username: string, password: string): Promise<AccountSession | null> {
    const session = await this.authenticate(username, password, 'register');
    if (session) this.commitSession(session);
    return session;
  }

  /** POST /auth/login → 200 {token,userId,username}. Null on failure. */
  async login(username: string, password: string): Promise<AccountSession | null> {
    const session = await this.authenticate(username, password, 'login');
    if (session) this.commitSession(session);
    return session;
  }

  /**
   * Signs out: clears the session FIRST (signed-out semantics are
   * immediate), then best-effort informs the server. A dead server never
   * keeps a device signed in.
   */
  logout(): void {
    const current = this.session();
    this.session.set(null);
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.removeItem(SESSION_KEY);
      } catch {
        // storage errors: the in-memory session is cleared either way
      }
    }
    if (!current) return;
    this.discard(current); // fire-and-forget; the local session is already gone
  }

  /** Maps a rejecting auth status onto a UI-facing failure reason. */
  private classifyFailure(status: number): AuthFailure {
    if (status === 401) return 'unauthorized';
    if (status === 409) return 'conflict';
    if (status === 400) return 'bad-request';
    if (status === 429) return 'rate-limited';
    return 'unreachable'; // 5xx and anything unexpected: retry-able
  }

  private loadPersisted(): AccountSession | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<AccountSession>;
      return parsed.token && parsed.userId && parsed.username
        ? { token: parsed.token, userId: parsed.userId, username: parsed.username }
        : null;
    } catch {
      return null;
    }
  }

  private persistSession(session: AccountSession): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage errors — the signal still holds the session.
    }
  }

  /** Never throws: an unreachable server resolves to null. */
  private async execute(request: Promise<Response>): Promise<{ status: number; body: string } | null> {
    try {
      const response = await request;
      return { status: response.status, body: await response.text() };
    } catch {
      return null; // unreachable — every caller treats this as silent failure
    }
  }
}
