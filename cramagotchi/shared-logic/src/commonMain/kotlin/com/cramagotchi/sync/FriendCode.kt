package com.cramagotchi.sync

import com.cramagotchi.export.TsExport

/**
 * Friend-code helpers (phase 2). Codes are 6–8 Crockford-base32 characters:
 * the alphabet excludes I, L, O and U so a dictated or hand-copied code can
 * never resolve into an ambiguous letter. Normalization maps the remaining
 * visually-ambiguous letters (i/l → 1, o → 0) before validation; U has no
 * mapping and is simply invalid.
 */
@TsExport
object FriendCode {

    /** Crockford base32 alphabet: digits + consonant letters, no I/L/O/U. */
    const val ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ"

    /** Smallest / largest accepted code length (after normalization). */
    const val MIN_LENGTH = 6
    const val MAX_LENGTH = 8

    /**
     * Canonical form: uppercase, separators stripped, ambiguous letters
     * mapped (I→1, L→1, O→0). Idempotent: normalizing a normalized code
     * returns it unchanged.
     */
    fun normalize(raw: String): String = buildString {
        for (c in raw.uppercase()) when (c) {
            'I', 'L' -> append('1')
            'O' -> append('0')
            else -> if (c.isLetterOrDigit()) append(c)
        }
    }

    /** True when [raw] normalizes to MIN_LENGTH..MAX_LENGTH alphabet characters. */
    fun isValid(raw: String): Boolean {
        val normalized = normalize(raw)
        return normalized.length in MIN_LENGTH..MAX_LENGTH && normalized.all { it in ALPHABET }
    }
}
