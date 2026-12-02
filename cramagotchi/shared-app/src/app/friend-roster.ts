import { com } from '../assets/kmp/cramagotchi-shared-logic.js';

const FriendCode = com.cramagotchi.sync.FriendCode;

/** localStorage key holding the user's friend codes (phase 2). */
export const FRIEND_CODES_KEY = 'cramagotchi_friend_codes';

/**
 * The local friend roster: the codes this device compares against. The
 * server keeps the links, but the compare view reads its own list so it
 * works offline (docs/PHASE2-BACKEND.md — friends data never merges into
 * AppState). All bodies are stubbed for the TDD review gate.
 */
export const FriendRoster = {
  /** Stored codes, normalized, insertion order preserved. */
  list(): string[] {
    throw new Error('Phase 2 implementation (review-gated): FriendRoster.list');
  },

  /** Add a code (normalized, deduped); no-ops on invalid codes. */
  add(raw: string): void {
    throw new Error('Phase 2 implementation (review-gated): FriendRoster.add');
  },

  /** Drop a code from the roster. */
  remove(raw: string): void {
    throw new Error('Phase 2 implementation (review-gated): FriendRoster.remove');
  },
};
