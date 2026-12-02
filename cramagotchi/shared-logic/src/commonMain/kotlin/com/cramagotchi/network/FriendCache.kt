package com.cramagotchi.network

import com.cramagotchi.export.TsExport
import com.cramagotchi.sync.FriendCode
import com.cramagotchi.sync.PlayerSnapshot
import kotlinx.serialization.builtins.ListSerializer
import kotlinx.serialization.json.Json

/**
 * Tiny key-value store the cache runs on — backed by localStorage on the
 * web, SharedPreferences on Android, java.util.prefs on desktop. The web
 * transport implements it structurally (the TS side just needs get/set).
 */
@TsExport
interface KvStore {
    fun get(key: String): String?
    fun set(key: String, value: String)
    fun remove(key: String)
}

/**
 * Offline view-cache for friend snapshots (phase 2): fetched friends are
 * kept in the KV store so the compare gallery still renders when the
 * server is unreachable. Deliberately separate from `AppState` — friends
 * are display data, never game state. Failures are silent: a corrupt or
 * missing entry reads as null, never an error.
 */
@TsExport
object FriendCache {

    /** Namespaced key for one friend snapshot; codes normalize first. */
    fun key(code: String): String = "cramagotchi_friend_" + FriendCode.normalize(code)

    /** Persist a freshly fetched friend snapshot. */
    fun save(store: KvStore, snapshot: PlayerSnapshot): Unit =
        TODO("Phase 2 implementation (review-gated)")

    /**
     * Load a cached snapshot; null when absent or corrupt (silent, so the
     * gallery just skips the entry offline).
     */
    fun load(store: KvStore, code: String): PlayerSnapshot? =
        TODO("Phase 2 implementation (review-gated)")

    /** Drop one cached friend (e.g. after a friend link is removed). */
    fun remove(store: KvStore, code: String): Unit =
        TODO("Phase 2 implementation (review-gated)")
}
