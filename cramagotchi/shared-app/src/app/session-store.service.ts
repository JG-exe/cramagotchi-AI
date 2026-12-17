import { Injectable, signal } from '@angular/core';

/** The account session as minted by the auth endpoints. */
export interface AccountSession {
  token: string;
  userId: string;
  username: string;
}

/** localStorage key holding the signed-in account session (milestone 4). */
export const SESSION_KEY = 'cramagotchi_session';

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
  /** Override in tests; points at the sync server in every environment. */
  baseUrl = 'http://localhost:8080';

  readonly session = signal<AccountSession | null>(this.loadPersisted());

  /** POST /auth/register → 201 {token,userId,username}. Null on failure. */
  async register(username: string, password: string): Promise<AccountSession | null> {
    return this.authenticate('/auth/register', username, password, 201);
  }

  /** POST /auth/login → 200 {token,userId,username}. Null on failure. */
  async login(username: string, password: string): Promise<AccountSession | null> {
    return this.authenticate('/auth/login', username, password, 200);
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
    void this.execute(fetch(this.baseUrl + '/auth/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${current.token}` },
    })); // fire-and-forget; the local session is already gone
  }

  private async authenticate(
    path: string,
    username: string,
    password: string,
    expectedStatus: number
  ): Promise<AccountSession | null> {
    const response = await this.execute(fetch(this.baseUrl + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    }));
    if (!response || response.status !== expectedStatus) return null;

    try {
      const parsed = JSON.parse(response.body) as Partial<AccountSession>;
      if (
        typeof parsed.token !== 'string' ||
        typeof parsed.userId !== 'string' ||
        typeof parsed.username !== 'string'
      ) {
        return null;
      }
      const session: AccountSession = {
        token: parsed.token,
        userId: parsed.userId,
        username: parsed.username,
      };
      this.persistSession(session);
      this.session.set(session);
      return session;
    } catch {
      return null;
    }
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
