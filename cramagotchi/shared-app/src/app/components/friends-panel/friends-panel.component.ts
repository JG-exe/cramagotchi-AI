import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FriendsApiService, FriendSnapshot } from '../../friends-api.service';
import { MonsterStoreService } from '../../services/monster-store.service';

/**
 * Phase 2 friends panel: the device's own code ("My code" card), an
 * add-friend form, and the compare gallery reusing the sanctuary's SVG
 * monster symbols. All behaviour is stubbed for the TDD review gate —
 * the specs in friends-panel.component.spec.ts define the contract.
 */
@Component({
  selector: 'app-friends-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './friends-panel.component.html',
  styleUrl: './friends-panel.component.css',
})
export class FriendsPanelComponent {
  private readonly api = inject(FriendsApiService);
  readonly store = inject(MonsterStoreService);

  /** The device identity, or null until registered. */
  readonly registration = signal<{ code: string; deviceToken: string } | null>(null);

  /** Friends rendered in the compare gallery (roster + fetched snapshots). */
  readonly friends = signal<FriendSnapshot[]>([]);

  /** Latest error shown under the add-friend form (empty = none). */
  readonly formError = signal('');
}

export type { FriendSnapshot };
