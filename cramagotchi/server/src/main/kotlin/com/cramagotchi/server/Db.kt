package com.cramagotchi.server

import java.sql.DriverManager

/**
 * Minimal JDBC store for the dumb snapshot backend (docs/PHASE2-BACKEND.md).
 * The server understands no game semantics — just opaque rows: players keyed
 * by friend code, and one-way friend links.
 *
 * One connection per operation: traffic is personal-server scale, and this
 * keeps the store trivially correct. Swap to a pool only if it ever matters.
 */
class Db(private val url: String, private val user: String = "", private val password: String = "") {

    private fun <T> withConnection(block: (java.sql.Connection) -> T): T =
        DriverManager.getConnection(url, user, password).use(block)

    /** Create the schema if absent. Safe to call on every boot. */
    fun init() {
        withConnection { conn ->
            conn.createStatement().use { st ->
                st.executeUpdate(
                    """
                    CREATE TABLE IF NOT EXISTS players (
                        code            VARCHAR(8)  PRIMARY KEY,
                        device_token    VARCHAR(128) NOT NULL,
                        display_name    VARCHAR(64)  NOT NULL,
                        current_stage   VARCHAR(32)  NOT NULL,
                        current_hue     INT          NOT NULL,
                        collection_json TEXT         NOT NULL,
                        updated_at      DOUBLE PRECISION NOT NULL
                    )
                    """.trimIndent()
                )
                st.executeUpdate(
                    """
                    CREATE TABLE IF NOT EXISTS friend_links (
                        owner_code  VARCHAR(8) NOT NULL REFERENCES players(code),
                        friend_code VARCHAR(8) NOT NULL REFERENCES players(code),
                        PRIMARY KEY (owner_code, friend_code)
                    )
                    """.trimIndent()
                )
            }
        }
    }

    /** Mint a fresh player: returns (code, deviceToken). Implementation phase. */
    fun createPlayer(): Pair<String, String> = TODO("Phase 2 implementation (review-gated)")

    /** Store a snapshot for an existing player. Returns false if unknown code. */
    fun putSnapshot(code: String, deviceToken: String, snapshot: PlayerSnapshotRow): Boolean =
        TODO("Phase 2 implementation (review-gated)")

    /** Read a snapshot; null when the code is unknown. */
    fun getSnapshot(code: String): PlayerSnapshotRow? = TODO("Phase 2 implementation (review-gated)")

    /** Device-token check: true when [deviceToken] matches player [code]. */
    fun tokenMatches(code: String, deviceToken: String): Boolean =
        TODO("Phase 2 implementation (review-gated)")

    /** Record a one-way link; idempotent. Returns false if either code is unknown. */
    fun addFriendLink(ownerCode: String, friendCode: String): Boolean =
        TODO("Phase 2 implementation (review-gated)")
}

/** Row-shaped snapshot as persisted / served — decoupled from transport DTOs. */
data class PlayerSnapshotRow(
    val code: String,
    val displayName: String,
    val currentStage: String,
    val currentHue: Int,
    val collectionJson: String,
    val updatedAt: Double
)
