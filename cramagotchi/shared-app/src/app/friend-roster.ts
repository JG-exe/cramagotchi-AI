import { com } from '../assets/kmp/cramagotchi-shared-logic.js';

const FriendCode = com.cramagotchi.sync.FriendCode;

/** localStorage key holding the user's friend codes (phase 2). */
export const FRIEND_CODES_KEY = 'cramagotchi_friend_codes';

/** Reads the roster; a missing or malformed entry is an empty roster. */
function readCodes(): string[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(FRIEND_CODES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((c): c is string => typeof c === 'string')
      : [];
  } catch {
    return [];
  }
}

function writeCodes(codes: string[]): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(FRIEND_CODES_KEY, JSON.stringify(codes));
  } catch {
    // Ignore storage errors — the roster lives for this session only.
  }
}

/**
 * The local friend roster: the codes this device compares against. The
 * server keeps the links, but the compare view reads its own list so it
 * works offline (docs/PHASE2-BACKEND.md — friends data never merges into
 * AppState).
 */
export const FriendRoster = {
  /** Stored codes, normalized, insertion order preserved. */
  list(): string[] {
    return readCodes();
  },

  /** Add a code (normalized, deduped); no-ops on invalid codes. */
  add(raw: string): void {
    if (!FriendCode.isValid(raw)) return;
    const code = FriendCode.normalize(raw);
    const codes = readCodes();
    if (codes.includes(code)) return;
    writeCodes([...codes, code]);
  },

  /** Drop a code from the roster. */
  remove(raw: string): void {
    const code = FriendCode.normalize(raw);
    writeCodes(readCodes().filter((c) => c !== code));
  },
};
