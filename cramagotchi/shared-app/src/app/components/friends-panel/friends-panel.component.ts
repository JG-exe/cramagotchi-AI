import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { com } from '../../../assets/kmp/cramagotchi-shared-logic.js';
import { FriendsApiService, FriendSnapshot, Registration } from '../../friends-api.service';
import { FriendRoster } from '../../friend-roster';

const FriendCode = com.cramagotchi.sync.FriendCode;

/**
 * Phase 2 friends panel: the device's own code ("My code" card), an
 * add-friend form, and the compare gallery reusing the sanctuary's SVG
 * monster symbols. The specs in friends-panel.component.spec.ts define
 * the contract.
 */
@Component({
  selector: 'app-friends-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './friends-panel.component.html',
  styleUrl: './friends-panel.component.css',
})
export class FriendsPanelComponent implements OnInit {
  private readonly api = inject(FriendsApiService);

  /** The device identity, or null until registered. */
  readonly registration = signal<Registration | null>(null);

  /** Friends rendered in the compare gallery (roster + fetched snapshots). */
  readonly friends = signal<FriendSnapshot[]>([]);

  /** Latest error shown under the add-friend form (empty = none). */
  readonly formError = signal('');

  /** The add-friend input's current value. */
  readonly draftCode = signal('');

  ngOnInit(): void {
    // Init at first change detection (not construction) so the identity
    // and roster reflect the latest persisted state when the panel opens.
    const stored = this.api.loadRegistration();
    this.registration.set(stored);
    if (stored) void this.fetchAll();
  }

  /** Create the device identity; a failed attempt stays silent. */
  async register(): Promise<void> {
    try {
      const identity = await this.api.register();
      if (identity) this.registration.set(identity);
    } catch {
      // Offline or server error — the prompt stays, no error spam.
    }
  }

  onDraftInput(value: string): void {
    this.draftCode.set(value);
    this.formError.set('');
  }

  /** Link a friend code to this device, remember it, show their gallery. */
  async addFriend(): Promise<void> {
    const registration = this.registration();
    if (!registration) return;
    const raw = this.draftCode();

    if (!FriendCode.isValid(raw)) {
      this.formError.set('Enter a valid friend code.');
      return;
    }
    const code = FriendCode.normalize(raw);
    if (code === registration.code) {
      this.formError.set('That is your own code.');
      return;
    }

    try {
      const ok = await this.api.addFriend(registration.code, registration.deviceToken, code);
      if (!ok) {
        this.formError.set('No registered player with that friend code yet.');
        return;
      }
      FriendRoster.add(raw);
      this.draftCode.set('');
      this.formError.set('');
      const snapshot = await this.api.fetchFriend(code);
      if (snapshot) this.upsertFriend(snapshot);
    } catch {
      this.formError.set('Could not reach the server. Try again later.');
    }
  }

  /** Re-fetch every roster friend's snapshot. */
  async refreshFriends(): Promise<void> {
    await this.fetchAll();
  }

  /** Lowercased species id for the shared gallery symbol: #cram-body-… */
  speciesKey(speciesId: string): string {
    return speciesId.toLowerCase();
  }

  /** Per-monster tint override for the shared `--stage-fill` token. */
  fill(hue: number): string {
    return `hsl(${hue} 42% 62%)`;
  }

  /** Fetch a snapshot for every roster code; offline friends are skipped. */
  private async fetchAll(): Promise<void> {
    const codes = FriendRoster.list();
    await Promise.all(
      codes.map(async (code) => {
        const snapshot = await this.api.fetchFriend(code);
        if (snapshot) this.upsertFriend(snapshot);
      })
    );
  }

  private upsertFriend(snapshot: FriendSnapshot): void {
    this.friends.update((current) => [
      ...current.filter((f) => f.code !== snapshot.code),
      snapshot,
    ]);
  }
}

export type { FriendSnapshot };
