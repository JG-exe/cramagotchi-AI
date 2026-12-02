import { Injectable } from '@angular/core';
import { com } from '../assets/kmp/cramagotchi-shared-logic.js';
import type { CollectedMonster } from './services/monster-store.service';
import { MonsterStoreService } from './services/monster-store.service';

const Network = com.cramagotchi.network;

/** localStorage key holding the device's own identity (phase 2). */
export const REGISTRATION_KEY = 'cramagotchi_registration';

/** The device's own identity as minted by `POST /players`. */
export interface Registration {
  code: string;
  deviceToken: string;
}

/** A friend snapshot as the compare gallery consumes it. */
export interface FriendSnapshot {
  code: string;
  displayName: string;
  currentStage: string;
  currentHue: number;
  collection: CollectedMonster[];
  updatedAt: number;
}

/** localStorage-backed KvStore for the KMP FriendCache. */
const localStorageKv = {
  get(key: string): string | null {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
  },
  set(key: string, value: string): void {
    if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
  },
  remove(key: string): void {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
  },
};

/**
 * The web transport for the snapshot API (phase 2, docs/PHASE2-BACKEND.md).
 * Dumb on purpose: it executes the HttpRequestSpec the KMP module builds
 * (fetch), hands (status, body) back to the KMP parsers, and touches the
 * KMP FriendCache. Every failure is silent — callers get null/false and
 * the app keeps working offline.
 *
 * All method bodies are stubbed for the TDD review gate.
 */
@Injectable({ providedIn: 'root' })
export class FriendsApiService {
  /** Override in tests; points at the snapshot server in every environment. */
  baseUrl = 'http://localhost:8080';

  constructor(private readonly store: MonsterStoreService) {}

  /** The persisted identity, or null when this device never registered. */
  loadRegistration(): Registration | null {
    throw new Error('Phase 2 implementation (review-gated): loadRegistration');
  }

  /** POST /players; persists the minted identity. Null on any failure. */
  async register(): Promise<Registration | null> {
    throw new Error('Phase 2 implementation (review-gated): register');
  }

  /**
   * Push the queued snapshot for the device's identity. On success clears
   * the store's pending flag; on any failure the pending flag survives for
   * the next sync point. Returns true only on 204.
   */
  async pushSnapshot(code: string, deviceToken: string): Promise<boolean> {
    throw new Error('Phase 2 implementation (review-gated): pushSnapshot');
  }

  /**
   * Fetch a friend's snapshot; on any failure silently falls back to the
   * offline FriendCache entry (null when there is none).
   */
  async fetchFriend(code: string): Promise<FriendSnapshot | null> {
    throw new Error('Phase 2 implementation (review-gated): fetchFriend');
  }

  /** PUT /players/{owner}/friends; true only on 200. */
  async addFriend(ownerCode: string, deviceToken: string, friendCode: string): Promise<boolean> {
    throw new Error('Phase 2 implementation (review-gated): addFriend');
  }
}
