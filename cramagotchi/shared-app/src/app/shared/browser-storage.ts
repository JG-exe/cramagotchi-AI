import { signal } from '@angular/core';

/**
 * localStorage that never throws. Storage can be missing, full or blocked
 * (private mode); the app then simply runs without remembering anything.
 */

const failing = signal(false);

/** True while writes fail: what the user does now is lost on reload. */
export const storageFailing = failing.asReadonly();

/** The stored value; null when there is none or storage is unavailable. */
export function readItem(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeItem(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
    failing.set(false);
  } catch {
    failing.set(true); // kept in memory only
  }
}

export function removeItem(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Nothing stored, nothing to remove.
  }
}
