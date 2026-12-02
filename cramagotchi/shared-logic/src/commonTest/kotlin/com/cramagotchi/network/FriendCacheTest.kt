package com.cramagotchi.network

import com.cramagotchi.engine.CramagotchiEngine
import com.cramagotchi.sync.SnapshotBuilder
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull

/**
 * TDD suite for the offline friend-view cache (phase 2): fetched friends are
 * kept per code, reads are silent on missing/corrupt entries, and the cache
 * never touches game state.
 */
class FriendCacheTest {

    private val baseTime = 1_700_000_000_000.0

    private val memory = object : KvStore {
        val map = mutableMapOf<String, String>()
        override fun get(key: String): String? = map[key]
        override fun set(key: String, value: String) { map[key] = value }
        override fun remove(key: String) { map.remove(key) }
    }

    private fun snapshot(code: String, name: String = "Jo") = SnapshotBuilder.build(
        CramagotchiEngine.createInitialState("Munch", baseTime, seedHueRng = 0.25),
        code, name, baseTime
    )

    @Test
    fun testRoundTripThroughKvStore() {
        val original = snapshot("ABCD123")
        FriendCache.save(memory, original)
        assertEquals(original, FriendCache.load(memory, "ABCD123"))
    }

    @Test
    fun testKeysNormalizeSoAnyUserFormattingHitsTheSameEntry() {
        FriendCache.save(memory, snapshot("ABCD123"))
        // The user typed the code with separators/ambiguous letters.
        assertEquals(
            snapshot("ABCD123").displayName,
            FriendCache.load(memory, "ab-cd 123")?.displayName
        )
    }

    @Test
    fun testCodesAreIsolated() {
        FriendCache.save(memory, snapshot("ABCD123", "Jo"))
        FriendCache.save(memory, snapshot("WXYZ789", "Sam"))
        assertEquals("Jo", FriendCache.load(memory, "ABCD123")?.displayName)
        assertEquals("Sam", FriendCache.load(memory, "WXYZ789")?.displayName)
    }

    @Test
    fun testMissingEntryLoadsAsNull() {
        assertNull(FriendCache.load(memory, "ZZZZZZ"))
    }

    @Test
    fun testCorruptEntryLoadsAsNullNeverThrows() {
        memory.map[FriendCache.key("ABCD123")] = "}{ not json"
        assertNull(FriendCache.load(memory, "ABCD123"))
    }

    @Test
    fun testRemoveDropsOnlyOneEntry() {
        FriendCache.save(memory, snapshot("ABCD123", "Jo"))
        FriendCache.save(memory, snapshot("WXYZ789", "Sam"))
        FriendCache.remove(memory, "ABCD123")
        assertNull(FriendCache.load(memory, "ABCD123"))
        assertEquals("Sam", FriendCache.load(memory, "WXYZ789")?.displayName)
    }
}
