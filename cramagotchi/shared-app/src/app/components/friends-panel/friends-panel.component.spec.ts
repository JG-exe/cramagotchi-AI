import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { FriendsPanelComponent } from './friends-panel.component';
import { FriendsApiService, REGISTRATION_KEY } from '../../friends-api.service';
import { FRIEND_CODES_KEY } from '../../friend-roster';
import { MonsterStoreService } from '../../services/monster-store.service';

/**
 * TDD Test Suite for the friends panel (phase 2, docs/PHASE2-BACKEND.md).
 * Written FIRST — must be reviewed before implementation.
 *
 * Contract under test:
 * - Unregistered: shows a "create code" action; clicking registers via the
 *   API and shows the minted code. A failed registration is silent (the
 *   prompt stays, no error spam).
 * - Registered: shows my code (copyable-looking, stable across re-renders).
 * - Add-friend form: invalid codes are rejected locally with a visible
 *   message and NO network call; valid codes call addFriend with MY
 *   identity, clear the error, and fetch the friend's snapshot.
 * - Compare gallery: on open, every roster code's snapshot is fetched and
 *   its retired monsters render with the shared SVG symbols; the refresh
 *   button re-fetches everything.
 * - Server down: a notice says friends are temporarily unavailable, the
 *   actions that need the server are disabled, saved friends stay visible,
 *   and "Try again" recovers without reloading the app.
 */
describe('FriendsPanelComponent', () => {
  let fixture: ComponentFixture<FriendsPanelComponent>;
  let api: {
    loadRegistration: ReturnType<typeof vi.fn>;
    register: ReturnType<typeof vi.fn>;
    addFriend: ReturnType<typeof vi.fn>;
    fetchFriend: ReturnType<typeof vi.fn>;
    pushSnapshot: ReturnType<typeof vi.fn>;
    isAvailable: ReturnType<typeof vi.fn>;
  };

  const myIdentity = { code: 'MYCODE1', deviceToken: 'tok-me' };

  const friendWire = (code: string, name: string, count = 2) => ({
    code,
    displayName: name,
    currentStage: 'EGG',
    currentHue: 42,
    updatedAt: 1.7e12,
    collection: Array.from({ length: count }, (_, i) => ({
      speciesId: 'GRADUATED_BEAST',
      hue: (i * 40) % 360,
      collectedAt: 1.7e12 + i,
      sleeping: false,
    })),
  });

  beforeEach(async () => {
    localStorage.clear();
    api = {
      loadRegistration: vi.fn(() => null),
      register: vi.fn(async () => null),
      addFriend: vi.fn(async () => false),
      fetchFriend: vi.fn(async () => null),
      pushSnapshot: vi.fn(async () => false),
      isAvailable: vi.fn(async () => true),
    };

    await TestBed
      .configureTestingModule({
        imports: [FriendsPanelComponent],
      })
      .overrideProvider(FriendsApiService, { useValue: api })
      .overrideProvider(MonsterStoreService, { useValue: {} as MonsterStoreService })
      .compileComponents();

    fixture = TestBed.createComponent(FriendsPanelComponent);
  });

  // ── identity ("My code" card) ────────────────────────────

  it('prompts to create a code when the device is unregistered', async () => {
    await fixture.whenStable();
    fixture.detectChanges();

    const prompt = fixture.nativeElement.querySelector('[data-testid="register-prompt"]');
    expect(prompt).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[data-testid="my-code"]')).toBeNull();
  });

  it('register calls the api and shows the minted code on success', async () => {
    api.register.mockResolvedValueOnce(myIdentity);
    await fixture.whenStable();
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('[data-testid="register-button"]') as HTMLButtonElement).click();
    await new Promise(r => setTimeout(r));
    fixture.detectChanges();

    expect(api.register).toHaveBeenCalledTimes(1);
    const code = fixture.nativeElement.querySelector('[data-testid="my-code"]');
    expect(code?.textContent).toContain('MYCODE1');
  });

  it('a failed registration stays silent and keeps the prompt', async () => {
    api.register.mockRejectedValueOnce(new TypeError('offline'));
    await fixture.whenStable();
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('[data-testid="register-button"]') as HTMLButtonElement).click();
    await new Promise(r => setTimeout(r));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-testid="my-code"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('[data-testid="register-prompt"]')).toBeTruthy();
  });

  it('shows my persisted code when the device is registered', async () => {
    localStorage.setItem(REGISTRATION_KEY, JSON.stringify(myIdentity));
    api.loadRegistration.mockReturnValueOnce(myIdentity);
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-testid="register-prompt"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('[data-testid="my-code"]')?.textContent).toContain('MYCODE1');
  });

  // ── add-friend form ──────────────────────────────────────

  it('rejects an invalid code locally without any network call', async () => {
    localStorage.setItem(REGISTRATION_KEY, JSON.stringify(myIdentity));
    api.loadRegistration.mockReturnValue(myIdentity);
    await fixture.whenStable();
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('[data-testid="friend-code-input"]') as HTMLInputElement;
    input.value = 'AB-U-12'; // U is excluded from the Crockford alphabet
    input.dispatchEvent(new Event('input'));
    (fixture.nativeElement.querySelector('[data-testid="add-friend-button"]') as HTMLButtonElement).click();
    await new Promise(r => setTimeout(r));
    fixture.detectChanges();

    expect(api.addFriend).not.toHaveBeenCalled();
    expect(fixture.nativeElement.querySelector('[data-testid="form-error"]')?.textContent)
      .toContain('valid');
  });

  it('adds a valid friend code with my identity and fetches their snapshot', async () => {
    localStorage.setItem(REGISTRATION_KEY, JSON.stringify(myIdentity));
    api.loadRegistration.mockReturnValue(myIdentity);
    api.addFriend.mockResolvedValueOnce(true);
    api.fetchFriend.mockResolvedValueOnce(friendWire('FRND123', 'Sam'));
    await fixture.whenStable();
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('[data-testid="friend-code-input"]') as HTMLInputElement;
    input.value = 'fr-nd 123'; // messy user input must normalize
    input.dispatchEvent(new Event('input'));
    (fixture.nativeElement.querySelector('[data-testid="add-friend-button"]') as HTMLButtonElement).click();
    await new Promise(r => setTimeout(r));
    fixture.detectChanges();

    expect(api.addFriend).toHaveBeenCalledWith('MYCODE1', 'tok-me', 'FRND123');
    expect(api.fetchFriend).toHaveBeenCalledWith('FRND123');
    // The roster remembers the code across reloads.
    expect(JSON.parse(localStorage.getItem(FRIEND_CODES_KEY)!)).toEqual(['FRND123']);
    // The form error cleared.
    expect(fixture.nativeElement.querySelector('[data-testid="form-error"]')?.textContent?.trim()).toBe('');
  });

  it('shows a failure message without adding the code when the server rejects', async () => {
    localStorage.setItem(REGISTRATION_KEY, JSON.stringify(myIdentity));
    api.loadRegistration.mockReturnValue(myIdentity);
    api.addFriend.mockResolvedValueOnce(false); // unknown friend on the server
    await fixture.whenStable();
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('[data-testid="friend-code-input"]') as HTMLInputElement;
    input.value = 'ZZZZZZ';
    input.dispatchEvent(new Event('input'));
    (fixture.nativeElement.querySelector('[data-testid="add-friend-button"]') as HTMLButtonElement).click();
    await new Promise(r => setTimeout(r));
    fixture.detectChanges();

    expect(api.fetchFriend).not.toHaveBeenCalled();
    expect(JSON.parse(localStorage.getItem(FRIEND_CODES_KEY) ?? '[]')).toEqual([]);
    expect(fixture.nativeElement.querySelector('[data-testid="form-error"]')?.textContent)
      .toContain('friend');
  });

  // ── compare gallery ──────────────────────────────────────

  it('renders each roster friend and their retired monsters on open', async () => {
    localStorage.setItem(REGISTRATION_KEY, JSON.stringify(myIdentity));
    localStorage.setItem(FRIEND_CODES_KEY, JSON.stringify(['FRND123', 'FRND456']));
    api.loadRegistration.mockReturnValue(myIdentity);
    api.fetchFriend.mockImplementation(async (code: string) =>
      code === 'FRND123' ? friendWire('FRND123', 'Sam', 2) : null // 456 offline → skipped
    );
    await fixture.whenStable();
    fixture.detectChanges();

    expect(api.fetchFriend).toHaveBeenCalledTimes(2);

    const cards = fixture.nativeElement.querySelectorAll('[data-testid="friend-card"]');
    expect(cards.length).toBe(1); // only the friend with a snapshot renders
    expect(cards[0].textContent).toContain('Sam');
    expect(cards[0].querySelectorAll('[data-testid="friend-collection-item"]').length).toBe(2);
  });

  it('the refresh button re-fetches every roster friend', async () => {
    localStorage.setItem(REGISTRATION_KEY, JSON.stringify(myIdentity));
    localStorage.setItem(FRIEND_CODES_KEY, JSON.stringify(['FRND123']));
    api.loadRegistration.mockReturnValue(myIdentity);
    api.fetchFriend.mockResolvedValue(friendWire('FRND123', 'Sam'));
    await fixture.whenStable();
    fixture.detectChanges();

    const callsAfterOpen = api.fetchFriend.mock.calls.length;
    (fixture.nativeElement.querySelector('[data-testid="refresh-friends"]') as HTMLButtonElement).click();
    await new Promise(r => setTimeout(r));
    fixture.detectChanges();

    expect(api.fetchFriend.mock.calls.length).toBe(callsAfterOpen + 1);
  });

  // ── server temporarily unavailable ───────────────────────

  describe('when the server is down', () => {
    const $ = <T extends HTMLElement>(testId: string): T | null =>
      fixture.nativeElement.querySelector(`[data-testid="${testId}"]`);

    const settle = async (): Promise<void> => {
      fixture.detectChanges();
      await new Promise(r => setTimeout(r));
      await new Promise(r => setTimeout(r));
      fixture.detectChanges();
    };

    const registered = (): void => {
      localStorage.setItem(REGISTRATION_KEY, JSON.stringify(myIdentity));
      api.loadRegistration.mockReturnValue(myIdentity);
    };

    it('shows no notice while the server is available', async () => {
      await settle();

      expect(api.isAvailable).toHaveBeenCalled();
      expect($('friends-unavailable')).toBeNull();
      expect($<HTMLButtonElement>('register-button')!.disabled).toBe(false);
    });

    it('tells an unregistered player and disables creating a code', async () => {
      api.isAvailable.mockResolvedValue(false);
      await settle();

      const notice = $('friends-unavailable');
      expect(notice?.textContent).toContain('Friends is temporarily unavailable.');
      expect(notice?.textContent).toContain('Your own progress is safe on this device.');
      expect(notice?.querySelector('[role="status"]') ?? notice?.closest('[role="status"]')).toBeTruthy();
      expect($<HTMLButtonElement>('register-button')!.disabled).toBe(true);
    });

    it('tells a registered player, keeps saved friends visible and disables adding', async () => {
      registered();
      localStorage.setItem(FRIEND_CODES_KEY, JSON.stringify(['FRND123']));
      api.isAvailable.mockResolvedValue(false);
      api.fetchFriend.mockResolvedValue(friendWire('FRND123', 'Sam')); // from the cache
      await settle();

      expect($('friends-unavailable')).toBeTruthy();
      expect($('my-code')?.textContent).toContain('MYCODE1');
      expect($('friend-card')?.textContent).toContain('Sam');
      expect($<HTMLButtonElement>('add-friend-button')!.disabled).toBe(true);
    });

    it('"Try again" clears the notice and loads friends once the server is back', async () => {
      registered();
      localStorage.setItem(FRIEND_CODES_KEY, JSON.stringify(['FRND123']));
      api.isAvailable.mockResolvedValue(false);
      await settle();
      expect($('friend-card')).toBeNull();

      api.isAvailable.mockResolvedValue(true);
      api.fetchFriend.mockResolvedValue(friendWire('FRND123', 'Sam'));
      $<HTMLButtonElement>('friends-retry')!.click();
      await settle();

      expect($('friends-unavailable')).toBeNull();
      expect($('friend-card')?.textContent).toContain('Sam');
      expect($<HTMLButtonElement>('add-friend-button')!.disabled).toBe(false);
    });

    it('shows the notice when the server goes down before creating a code', async () => {
      await settle();
      api.isAvailable.mockResolvedValue(false);

      $<HTMLButtonElement>('register-button')!.click();
      await settle();

      expect($('friends-unavailable')).toBeTruthy();
    });

    it('does not blame the friend code when the server goes down while adding', async () => {
      registered();
      await settle();
      api.isAvailable.mockResolvedValue(false);

      const input = $<HTMLInputElement>('friend-code-input')!;
      input.value = 'ZZZZZZ';
      input.dispatchEvent(new Event('input'));
      $<HTMLButtonElement>('add-friend-button')!.click();
      await settle();

      expect($('friends-unavailable')).toBeTruthy();
      expect($('form-error')?.textContent).not.toContain('No registered player');
      expect(input.value).toBe('ZZZZZZ'); // ready for the retry
    });
  });
});
