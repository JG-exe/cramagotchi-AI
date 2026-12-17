package com.cramagotchi.server

import com.cramagotchi.sync.FriendCode
import java.security.SecureRandom
import java.sql.DriverManager
import java.sql.SQLIntegrityConstraintViolationException
import java.sql.Timestamp
import java.time.Instant
import java.util.UUID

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
                // Phase 3 accounts (docs/PHASE3-ACCOUNTS-SYNC.md). Case-insensitive
                // unique usernames via a lowercased mirror column + unique index
                // (works identically on H2 and Postgres).
                st.executeUpdate(
                    """
                    CREATE TABLE IF NOT EXISTS users (
                        id             UUID PRIMARY KEY,
                        username       VARCHAR(32) NOT NULL,
                        username_lower VARCHAR(32) NOT NULL,
                        password_hash  TEXT        NOT NULL,
                        created_at     TIMESTAMP   NOT NULL
                    )
                    """.trimIndent()
                )
                st.executeUpdate(
                    "CREATE UNIQUE INDEX IF NOT EXISTS users_username_lower_idx ON users (username_lower)"
                )
                // Opaque sessions: ONLY the SHA-256 hash of the token is stored.
                // A session is active while revoked_at IS NULL.
                st.executeUpdate(
                    """
                    CREATE TABLE IF NOT EXISTS sessions (
                        token_hash   VARCHAR(64) PRIMARY KEY,
                        user_id      UUID        NOT NULL REFERENCES users(id),
                        created_at   TIMESTAMP   NOT NULL,
                        last_seen_at TIMESTAMP   NOT NULL,
                        revoked_at   TIMESTAMP   NULL
                    )
                    """.trimIndent()
                )
                // Phase 3 sync (docs/PHASE3-ACCOUNTS-SYNC.md). The server is a
                // sequencer and broadcaster, nothing more: event payloads are
                // opaque JSON. seq is per-user monotonic; event_id is unique
                // per user so a redelivered event is an idempotent no-op.
                st.executeUpdate(
                    """
                    CREATE TABLE IF NOT EXISTS sync_events (
                        user_id      UUID         NOT NULL REFERENCES users(id),
                        seq          BIGINT       NOT NULL,
                        event_id     UUID         NOT NULL,
                        type         VARCHAR(64)  NOT NULL,
                        payload_json TEXT         NOT NULL,
                        client_ts    BIGINT       NOT NULL,
                        server_ts    TIMESTAMP    NOT NULL,
                        PRIMARY KEY (user_id, seq)
                    )
                    """.trimIndent()
                )
                st.executeUpdate(
                    "CREATE UNIQUE INDEX IF NOT EXISTS sync_events_user_event_idx ON sync_events (user_id, event_id)"
                )
                // Exactly one latest checkpoint per user; state_json is opaque.
                st.executeUpdate(
                    """
                    CREATE TABLE IF NOT EXISTS sync_checkpoints (
                        user_id    UUID      PRIMARY KEY REFERENCES users(id),
                        seq        BIGINT    NOT NULL,
                        state_json TEXT      NOT NULL,
                        updated_at TIMESTAMP NOT NULL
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

    // ── accounts (phase 3, docs/PHASE3-ACCOUNTS-SYNC.md) ─────

    /**
     * Create a user with an argon2id [passwordHash]. Returns the row, or null
     * when the username is taken (case-insensitive — the lowercased mirror
     * column carries the unique index). Never receives or returns plaintext.
     */
    fun registerUser(username: String, passwordHash: String): UserRow? = withConnection { conn ->
        try {
            conn.prepareStatement(
                """
                INSERT INTO users (id, username, username_lower, password_hash, created_at)
                VALUES (?, ?, ?, ?, ?)
                """.trimIndent()
            ).use { ps ->
                val id = UUID.randomUUID()
                val now = Timestamp.from(Instant.now())
                ps.setObject(1, id)
                ps.setString(2, username)
                ps.setString(3, username.lowercase())
                ps.setString(4, passwordHash)
                ps.setTimestamp(5, now)
                if (ps.executeUpdate() == 1) UserRow(id, username, passwordHash) else null
            }
        } catch (_: SQLIntegrityConstraintViolationException) {
            null // unique(username_lower): taken, case-insensitively
        }
    }

    /** Look a user up by username (case-insensitive); null when unknown. */
    fun findUser(username: String): UserRow? = withConnection { conn ->
        conn.prepareStatement(
            "SELECT id, username, password_hash FROM users WHERE username_lower = ?"
        ).use { ps ->
            ps.setString(1, username.lowercase())
            ps.executeQuery().use { rs ->
                if (!rs.next()) null else UserRow(
                    id = rs.getObject("id", UUID::class.java),
                    username = rs.getString("username"),
                    passwordHash = rs.getString("password_hash")
                )
            }
        }
    }

    /**
     * Issue a session for [userId]: an opaque 256-bit random token (returned),
     * of which only the SHA-256 hash is persisted.
     */
    fun createSession(userId: UUID): String {
        val token = newOpaqueToken()
        val hash = sha256Hex(token)
        withConnection { conn ->
            conn.prepareStatement(
                """
                INSERT INTO sessions (token_hash, user_id, created_at, last_seen_at)
                VALUES (?, ?, ?, ?)
                """.trimIndent()
            ).use { ps ->
                val now = Timestamp.from(Instant.now())
                ps.setString(1, hash)
                ps.setObject(2, userId)
                ps.setTimestamp(3, now)
                ps.setTimestamp(4, now)
                ps.executeUpdate()
            }
        }
        return token
    }

    /** The session's user, when [token] is a live (non-revoked) session. */
    fun sessionUserId(token: String): UUID? {
        val hash = sha256Hex(token)
        return withConnection { conn ->
            conn.prepareStatement(
                "SELECT user_id FROM sessions WHERE token_hash = ? AND revoked_at IS NULL"
            ).use { ps ->
                ps.setString(1, hash)
                ps.executeQuery().use { rs ->
                    if (!rs.next()) null else rs.getObject("user_id", UUID::class.java)
                }
            }
        }?.also {
            // Best-effort liveness touch; failures must not fail the auth.
            runCatching {
                withConnection { conn ->
                    conn.prepareStatement(
                        "UPDATE sessions SET last_seen_at = ? WHERE token_hash = ?"
                    ).use { ps ->
                        ps.setTimestamp(1, Timestamp.from(Instant.now()))
                        ps.setString(2, hash)
                        ps.executeUpdate()
                    }
                }
            }
        }
    }

    /** Revoke the session for [token]; true when a live session was revoked. */
    fun revokeSession(token: String): Boolean {
        val hash = sha256Hex(token)
        return withConnection { conn ->
            conn.prepareStatement(
                "UPDATE sessions SET revoked_at = ? WHERE token_hash = ? AND revoked_at IS NULL"
            ).use { ps ->
                ps.setTimestamp(1, Timestamp.from(Instant.now()))
                ps.setString(2, hash)
                ps.executeUpdate() == 1
            }
        }
    }

    // ── sync event log + checkpoints (phase 3, docs/PHASE3-ACCOUNTS-SYNC.md) ──

    /**
     * The sequencer. Appends [envelopes] to the user's event log inside ONE
     * transaction, assigning each fresh event seq = max(seq) + 1 (H2 and
     * Postgres compatible). A repeated [SyncEnvelope.eventId] (per user) is
     * an idempotent no-op acked with its ORIGINAL seq — no second row.
     *
     * Concurrent appends from the same user can race on max+1; the
     * (user_id, seq) unique constraint arbitrates and the whole transaction
     * is retried, so duplicate seqs can never be committed. Ack order
     * matches submission order.
     */
    fun appendSyncEvents(userId: UUID, envelopes: List<SyncEnvelope>): List<SyncAck> {
        require(envelopes.isNotEmpty()) { "appendSyncEvents needs at least one envelope" }
        var attempts = 0
        while (true) {
            try {
                return withConnection { conn ->
                    conn.autoCommit = false
                    try {
                        val acks = envelopes.map { envelope ->
                            // Idempotency: a known eventId returns its original seq.
                            val existing = conn.prepareStatement(
                                "SELECT seq FROM sync_events WHERE user_id = ? AND event_id = ?"
                            ).use { ps ->
                                ps.setObject(1, userId)
                                ps.setObject(2, envelope.eventIdAsUuid)
                                ps.executeQuery().use { rs -> if (rs.next()) rs.getLong("seq") else null }
                            }
                            if (existing != null) return@map SyncAck(envelope.eventId, existing)

                            val seq = conn.prepareStatement(
                                "SELECT COALESCE(MAX(seq), 0) + 1 FROM sync_events WHERE user_id = ?"
                            ).use { ps ->
                                ps.setObject(1, userId)
                                ps.executeQuery().use { rs ->
                                    rs.next()
                                    rs.getLong(1)
                                }
                            }
                            conn.prepareStatement(
                                """
                                INSERT INTO sync_events (user_id, seq, event_id, type, payload_json, client_ts, server_ts)
                                VALUES (?, ?, ?, ?, ?, ?, ?)
                                """.trimIndent()
                            ).use { ps ->
                                ps.setObject(1, userId)
                                ps.setLong(2, seq)
                                ps.setObject(3, envelope.eventIdAsUuid)
                                ps.setString(4, envelope.type)
                                ps.setString(5, envelope.payloadJson)
                                ps.setLong(6, envelope.clientTs)
                                ps.setTimestamp(7, Timestamp.from(Instant.now()))
                                ps.executeUpdate()
                            }
                            SyncAck(envelope.eventId, seq)
                        }
                        conn.commit()
                        acks
                    } catch (e: Exception) {
                        conn.rollback()
                        throw e
                    } finally {
                        conn.autoCommit = true
                    }
                }
            } catch (e: SQLIntegrityConstraintViolationException) {
                // Lost a max+1 race against a concurrent append of the same
                // user: the unique constraint rejected us — retry wholesale.
                if (++attempts >= 10) throw e
            }
        }
    }

    /** All rows with seq > [since] for the user, in ascending seq order. */
    fun syncEventsSince(userId: UUID, since: Long): List<StoredSyncEvent> = withConnection { conn ->
        conn.prepareStatement(
            """
            SELECT seq, event_id, type, payload_json, client_ts
            FROM sync_events
            WHERE user_id = ? AND seq > ?
            ORDER BY seq ASC
            """.trimIndent()
        ).use { ps ->
            ps.setObject(1, userId)
            ps.setLong(2, since)
            ps.executeQuery().use { rs ->
                buildList {
                    while (rs.next()) add(
                        StoredSyncEvent(
                            seq = rs.getLong("seq"),
                            eventId = rs.getObject("event_id", UUID::class.java).toString(),
                            type = rs.getString("type"),
                            payloadJson = rs.getString("payload_json"),
                            clientTs = rs.getLong("client_ts")
                        )
                    )
                }
            }
        }
    }

    /** The single latest checkpoint of the user; null when none was stored yet. */
    fun latestCheckpoint(userId: UUID): StoredCheckpoint? = withConnection { conn ->
        conn.prepareStatement(
            "SELECT seq, state_json FROM sync_checkpoints WHERE user_id = ?"
        ).use { ps ->
            ps.setObject(1, userId)
            ps.executeQuery().use { rs ->
                if (!rs.next()) null else StoredCheckpoint(
                    seq = rs.getLong("seq"),
                    stateJson = rs.getString("state_json")
                )
            }
        }
    }

    /**
     * Store/overwrite the user's single checkpoint row (upsert: update first,
     * insert when absent — works identically on H2 and Postgres).
     */
    fun putCheckpoint(userId: UUID, seq: Long, stateJson: String) = withConnection { conn ->
        val updated = conn.prepareStatement(
            "UPDATE sync_checkpoints SET seq = ?, state_json = ?, updated_at = ? WHERE user_id = ?"
        ).use { ps ->
            ps.setLong(1, seq)
            ps.setString(2, stateJson)
            ps.setTimestamp(3, Timestamp.from(Instant.now()))
            ps.setObject(4, userId)
            ps.executeUpdate()
        }
        if (updated == 0) {
            try {
                conn.prepareStatement(
                    """
                    INSERT INTO sync_checkpoints (user_id, seq, state_json, updated_at)
                    VALUES (?, ?, ?, ?)
                    """.trimIndent()
                ).use { ps ->
                    ps.setObject(1, userId)
                    ps.setLong(2, seq)
                    ps.setString(3, stateJson)
                    ps.setTimestamp(4, Timestamp.from(Instant.now()))
                    ps.executeUpdate()
                }
            } catch (_: SQLIntegrityConstraintViolationException) {
                // Raced a concurrent first insert: overwrite instead.
                conn.prepareStatement(
                    "UPDATE sync_checkpoints SET seq = ?, state_json = ?, updated_at = ? WHERE user_id = ?"
                ).use { ps ->
                    ps.setLong(1, seq)
                    ps.setString(2, stateJson)
                    ps.setTimestamp(3, Timestamp.from(Instant.now()))
                    ps.setObject(4, userId)
                    ps.executeUpdate()
                }
            }
        }
    }

    private fun newOpaqueToken(): String {
        val bytes = ByteArray(32)
        rng.nextBytes(bytes)
        return java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(bytes)
    }

    private fun sha256Hex(text: String): String =
        java.security.MessageDigest.getInstance("SHA-256")
            .digest(text.toByteArray(Charsets.UTF_8))
            .joinToString("") { "%02x".format(it) }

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

/** Row-shaped account: id, username as registered, argon2id PHC encoding. */
data class UserRow(
    val id: UUID,
    val username: String,
    val passwordHash: String
)

/** Row-shaped stored event, as persisted in sync_events. */
data class StoredSyncEvent(
    val seq: Long,
    val eventId: String,
    val type: String,
    val payloadJson: String,
    val clientTs: Long
)

/** Row-shaped stored checkpoint, as persisted in sync_checkpoints. */
data class StoredCheckpoint(
    val seq: Long,
    val stateJson: String
)
