package com.cramagotchi.server

import com.cramagotchi.sync.FriendCode
import java.security.SecureRandom
import java.sql.DriverManager
import java.sql.SQLIntegrityConstraintViolationException

/**
 * Minimal JDBC store for the dumb snapshot backend (docs/PHASE2-BACKEND.md).
 * The server understands no game semantics — just opaque rows: players keyed
 * by friend code, and one-way friend links.
 *
 * One connection per operation: traffic is personal-server scale, and this
 * keeps the store trivially correct. Swap to a pool only if it ever matters.
 */
class Db(private val url: String, private val user: String = "", private val password: String = "") {

    private val rng = SecureRandom()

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

    /**
     * Mint a fresh player: a 7-char Crockford friend code (unique — retried
     * on the (astronomically unlikely) PK collision) and a private 256-bit
     * device token (base64url). The row starts with empty defaults so
     * `GET /players/{code}` works before the first push.
     */
    fun createPlayer(): Pair<String, String> = withConnection { conn ->
        val token = newDeviceToken()
        var code = newFriendCode()
        var inserted = false
        while (!inserted) {
            try {
                conn.prepareStatement(
                    """
                    INSERT INTO players (code, device_token, display_name, current_stage, current_hue, collection_json, updated_at)
                    VALUES (?, ?, '', 'EGG', 0, '[]', 0.0)
                    """.trimIndent()
                ).use { ps ->
                    ps.setString(1, code)
                    ps.setString(2, token)
                    inserted = ps.executeUpdate() == 1
                }
            } catch (_: SQLIntegrityConstraintViolationException) {
                code = newFriendCode() // PK collision — roll again
            }
        }
        code to token
    }

    /** Store a snapshot for an existing player. Returns false if unknown code. */
    fun putSnapshot(code: String, row: PlayerSnapshotRow): Boolean = withConnection { conn ->
        conn.prepareStatement(
            """
            UPDATE players
            SET display_name = ?, current_stage = ?, current_hue = ?, collection_json = ?, updated_at = ?
            WHERE code = ?
            """.trimIndent()
        ).use { ps ->
            ps.setString(1, row.displayName.take(64))
            ps.setString(2, row.currentStage.take(32))
            ps.setInt(3, row.currentHue)
            ps.setString(4, row.collectionJson)
            ps.setDouble(5, row.updatedAt)
            ps.setString(6, code)
            ps.executeUpdate() == 1
        }
    }

    /** Read a snapshot; null when the code is unknown. */
    fun getSnapshot(code: String): PlayerSnapshotRow? = withConnection { conn ->
        conn.prepareStatement(
            "SELECT display_name, current_stage, current_hue, collection_json, updated_at FROM players WHERE code = ?"
        ).use { ps ->
            ps.setString(1, code)
            ps.executeQuery().use { rs ->
                if (!rs.next()) null else PlayerSnapshotRow(
                    code = code,
                    displayName = rs.getString("display_name"),
                    currentStage = rs.getString("current_stage"),
                    currentHue = rs.getInt("current_hue"),
                    collectionJson = rs.getString("collection_json"),
                    updatedAt = rs.getDouble("updated_at")
                )
            }
        }
    }

    /** Device-token check: true when [deviceToken] matches player [code]. */
    fun tokenMatches(code: String, deviceToken: String): Boolean = withConnection { conn ->
        conn.prepareStatement("SELECT device_token FROM players WHERE code = ?").use { ps ->
            ps.setString(1, code)
            ps.executeQuery().use { rs ->
                if (!rs.next()) false
                else java.security.MessageDigest.isEqual(
                    rs.getString("device_token").toByteArray(),
                    deviceToken.toByteArray()
                )
            }
        }
    }

    /** True when a player is registered under [code]. */
    fun playerExists(code: String): Boolean = withConnection { conn ->
        conn.prepareStatement("SELECT 1 FROM players WHERE code = ?").use { ps ->
            ps.setString(1, code)
            ps.executeQuery().use { it.next() }
        }
    }

    /**
     * Record a one-way link (owner sees friend). Idempotent: an existing
     * link is a no-op returning true. Returns false when either code is
     * unknown (FK would reject).
     */
    fun addFriendLink(ownerCode: String, friendCode: String): Boolean = withConnection { conn ->
        conn.prepareStatement(
            "SELECT 1 FROM friend_links WHERE owner_code = ? AND friend_code = ?"
        ).use { ps ->
            ps.setString(1, ownerCode)
            ps.setString(2, friendCode)
            if (ps.executeQuery().use { it.next() }) return@withConnection true
        }
        try {
            conn.prepareStatement(
                "INSERT INTO friend_links (owner_code, friend_code) VALUES (?, ?)"
            ).use { ps ->
                ps.setString(1, ownerCode)
                ps.setString(2, friendCode)
                ps.executeUpdate() == 1
            }
        } catch (_: SQLIntegrityConstraintViolationException) {
            // FK violation: owner or friend vanished mid-flight.
            false
        }
    }

    private fun newFriendCode(): String = buildString {
        repeat(7) { append(FriendCode.ALPHABET[rng.nextInt(FriendCode.ALPHABET.length)]) }
    }

    private fun newDeviceToken(): String {
        val bytes = ByteArray(32)
        rng.nextBytes(bytes)
        return java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(bytes)
    }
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
