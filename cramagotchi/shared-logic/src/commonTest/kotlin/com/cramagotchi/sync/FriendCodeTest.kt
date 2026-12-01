package com.cramagotchi.sync

import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

/**
 * TDD suite for friend-code handling (phase 2, docs/PHASE2-BACKEND.md —
 * 6–8 chars Crockford base32).
 *
 * Contract:
 *  - `normalize` uppercases, strips separators/dashes/spaces, and maps the
 *    visually-ambiguous letters (I→1, L→1, O→0); it is idempotent.
 *  - `isValid` accepts 6–8 alphabet characters after normalization and
 *    rejects everything else — wrong lengths, foreign symbols, and U
 *    (excluded from the Crockford alphabet with no mapping).
 */
class FriendCodeTest {

    // ── normalization ────────────────────────────────────────

    @Test
    fun testNormalizeUppercasesAndStripsSeparators() {
        assertEquals("ABCD12", FriendCode.normalize("ab-cd 12"))
        assertEquals("ABCD12", FriendCode.normalize(" ab.cd_12 "))
        assertEquals("ABCD12", FriendCode.normalize("ABCD12"))
    }

    @Test
    fun testNormalizeMapsAmbiguousLetters() {
        assertEquals("110", FriendCode.normalize("ilo"))
        assertEquals("110", FriendCode.normalize("ILO"))
        assertEquals("10011", FriendCode.normalize("l0o1i"))
    }

    @Test
    fun testNormalizeIsIdempotent() {
        val once = FriendCode.normalize("ab-cd ef-i1o")
        assertEquals(once, FriendCode.normalize(once))
    }

    // ── validation ───────────────────────────────────────────

    @Test
    fun testIsValidAccepts6To8CrockfordChars() {
        assertTrue(FriendCode.isValid("ABCD12"))   // 6
        assertTrue(FriendCode.isValid("ABCD123"))  // 7
        assertTrue(FriendCode.isValid("ABCD1234")) // 8
        assertTrue(FriendCode.isValid("ab-cd-ef")) // separators normalize away
        assertTrue(FriendCode.isValid("1LO2I3"))   // ambiguous letters map in
    }

    @Test
    fun testIsValidRejectsWrongLengths() {
        assertFalse(FriendCode.isValid(""))
        assertFalse(FriendCode.isValid("ABCDE"))        // 5 — too short
        assertFalse(FriendCode.isValid("ABCDEFGHI"))    // 9 — too long
    }

    @Test
    fun testIsValidRejectsNonAlphabetCharacters() {
        assertFalse(FriendCode.isValid("ABCU12"))  // U is excluded, no mapping
        assertFalse(FriendCode.isValid("ABC#12"))  // punctuation survives normalize
        assertFalse(FriendCode.isValid("ABCÄ12"))  // non-ASCII never passes
    }
}
