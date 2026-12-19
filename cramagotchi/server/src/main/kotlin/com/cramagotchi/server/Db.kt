package com.cramagotchi.server

import com.cramagotchi.sync.FriendCode
import org.sqlite.SQLiteConfig
import org.sqlite.SQLiteErrorCode
import java.security.SecureRandom
import java.sql.SQLException
import java.util.UUID

/**
 * Minimal SQLite store for the dumb snapshot backend (docs/PHASE2-BACKEND.md).
 * The server understands no game semantics — just opaque rows: players keyed
 * by friend code, and one-way friend links.
 *
 * Timestamps are epoch millis, ids are text. One connection per operation:
 * traffic is personal-server scale, and this keeps the store trivially correct. Swap to a pool only if it ever matters.
 */
class Db(private val url: String) {

    private val config = SQLiteConfig().apply {
        enforceForeignKeys(true) // off by default, and per connection
        setJournalMode(SQLiteConfig.JournalMode.WAL) // readers never wait for the writer
        setSynchronous(SQLiteConfig.SynchronousMode.NORMAL)
        setBusyTimeout(BUSY_TIMEOUT_MS) // one writer at a time: queue instead of failing
        // Take the write lock up front; upgrading a read mid-transaction
        // fails at once when another writer got in between.
        setTransactionMode(SQLiteConfig.TransactionMode.IMMEDIATE)
    }

    private val rng = SecureRandom()

    private fun <T> withConnection(block: (java.sql.Connection) -> T): T =
        config.createConnection(url).use(block)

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
                // unique usernames via a lowercased mirror column + unique index.
                st.executeUpdate(
                    """
                    CREATE TABLE IF NOT EXISTS users (
                        id             TEXT PRIMARY KEY,
                        username       VARCHAR(32) NOT NULL,
                        username_lower VARCHAR(32) NOT NULL,
                        password_hash  TEXT        NOT NULL,
                        created_at     INTEGER     NOT NULL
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
                        user_id      TEXT        NOT NULL REFERENCES users(id),
                        created_at   INTEGER   NOT NULL,
                        last_seen_at INTEGER   NOT NULL,
                        revoked_at   INTEGER   NULL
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
                        user_id      TEXT         NOT NULL REFERENCES users(id),
                        seq          BIGINT       NOT NULL,
                        event_id     TEXT         NOT NULL,
                        type         VARCHAR(64)  NOT NULL,
                        payload_json TEXT         NOT NULL,
                        client_ts    BIGINT       NOT NULL,
                        server_ts    INTEGER    NOT NULL,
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
                        user_id    TEXT      PRIMARY KEY REFERENCES users(id),
                        seq        BIGINT    NOT NULL,
                        state_json TEXT      NOT NULL,
                        updated_at INTEGER NOT NULL
                    )
                    """.trimIndent()
                )
                // The seq of the account's last full override. Seqs continue
                // from here, so devices that synced before can tell.
                st.executeUpdate(
                    """
                    CREATE TABLE IF NOT EXISTS sync_resets (
                        user_id TEXT   PRIMARY KEY REFERENCES users(id),
                        seq     BIGINT NOT NULL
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
            } catch (e: SQLException) {
                if (!e.isConstraintViolation) throw e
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
        } catch (e: SQLException) {
            if (!e.isConstraintViolation) throw e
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
                val now = System.currentTimeMillis()
                ps.setString(1, id.toString())
                ps.setString(2, username)
                ps.setString(3, username.lowercase())
                ps.setString(4, passwordHash)
                ps.setLong(5, now)
                if (ps.executeUpdate() == 1) UserRow(id, username, passwordHash) else null
            }
        } catch (e: SQLException) {
            if (!e.isConstraintViolation) throw e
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
                    id = UUID.fromString(rs.getString("id")),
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
                val now = System.currentTimeMillis()
                ps.setString(1, hash)
                ps.setString(2, userId.toString())
                ps.setLong(3, now)
                ps.setLong(4, now)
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
                    if (!rs.next()) null else UUID.fromString(rs.getString("user_id"))
                }
            }
        }?.also {
            // Best-effort liveness touch; failures must not fail the auth.
            runCatching {
                withConnection { conn ->
                    conn.prepareStatement(
                        "UPDATE sessions SET last_seen_at = ? WHERE token_hash = ?"
                    ).use { ps ->
                        ps.setLong(1, System.currentTimeMillis())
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
                ps.setLong(1, System.currentTimeMillis())
                ps.setString(2, hash)
                ps.executeUpdate() == 1
            }
        }
    }

    // ── sync event log + checkpoints (phase 3, docs/PHASE3-ACCOUNTS-SYNC.md) ──

    /**
     * The sequencer. Appends [envelopes] to the user's event log inside ONE
     * transaction, assigning each fresh event seq = head + 1. A repeated
     * [SyncEnvelope.eventId] (per user) is an idempotent no-op acked with its ORIGINAL seq — no second row.
     *
     * The transaction holds SQLite's write lock from its start, so concurrent
     * appends queue up and can never compute the same seq. Ack order
     * matches submission order.
     */
    fun appendSyncEvents(userId: UUID, envelopes: List<SyncEnvelope>): List<SyncAck> {
        require(envelopes.isNotEmpty()) { "appendSyncEvents needs at least one envelope" }
        return withConnection { conn ->
            conn.autoCommit = false
            try {
                val acks = envelopes.map { envelope ->
                    // Idempotency: a known eventId returns its original seq.
                    val existing = conn.prepareStatement(
                        "SELECT seq FROM sync_events WHERE user_id = ? AND event_id = ?"
                    ).use { ps ->
                        ps.setString(1, userId.toString())
                        ps.setString(2, envelope.eventIdAsUuid.toString())
                        ps.executeQuery().use { rs -> if (rs.next()) rs.getLong("seq") else null }
                    }
                    if (existing != null) return@map SyncAck(envelope.eventId, existing)

                    val seq = headSeq(conn, userId) + 1
                    conn.prepareStatement(
                        """
                        INSERT INTO sync_events (user_id, seq, event_id, type, payload_json, client_ts, server_ts)
                        VALUES (?, ?, ?, ?, ?, ?, ?)
                        """.trimIndent()
                    ).use { ps ->
                        ps.setString(1, userId.toString())
                        ps.setLong(2, seq)
                        ps.setString(3, envelope.eventIdAsUuid.toString())
                        ps.setString(4, envelope.type)
                        ps.setString(5, envelope.payloadJson)
                        ps.setLong(6, envelope.clientTs)
                        ps.setLong(7, System.currentTimeMillis())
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
            ps.setString(1, userId.toString())
            ps.setLong(2, since)
            ps.executeQuery().use { rs ->
                buildList {
                    while (rs.next()) add(
                        StoredSyncEvent(
                            seq = rs.getLong("seq"),
                            eventId = rs.getString("event_id"),
                            type = rs.getString("type"),
                            payloadJson = rs.getString("payload_json"),
                            clientTs = rs.getLong("client_ts")
                        )
                    )
                }
            }
        }
    }

    /** Highest seq the user's account has reached; 0 when nothing was stored. */
    fun headSeq(userId: UUID): Long = withConnection { conn -> headSeq(conn, userId) }

    /** An override empties the log, so its own seq counts as well. */
    private fun headSeq(conn: java.sql.Connection, userId: UUID): Long =
        conn.prepareStatement(
            """
            SELECT MAX(
                COALESCE((SELECT MAX(seq) FROM sync_events WHERE user_id = ?), 0),
                COALESCE((SELECT seq FROM sync_resets WHERE user_id = ?), 0)
            )
            """.trimIndent()
        ).use { ps ->
            ps.setString(1, userId.toString())
            ps.setString(2, userId.toString())
            ps.executeQuery().use { rs -> rs.next(); rs.getLong(1) }
        }

    /** Seq of the last full override; 0 when the account was never overridden. */
    fun replacedSeq(userId: UUID): Long = withConnection { conn ->
        conn.prepareStatement("SELECT seq FROM sync_resets WHERE user_id = ?").use { ps ->
            ps.setString(1, userId.toString())
            ps.executeQuery().use { rs -> if (rs.next()) rs.getLong("seq") else 0L }
        }
    }

    /**
     * Full override: in one transaction, wipe the user's event log and make
     * [stateJson] the only state. Returns the override's seq.
     */
    fun replaceState(userId: UUID, stateJson: String): Long = withConnection { conn ->
        conn.autoCommit = false
        try {
            val seq = headSeq(conn, userId) + 1
            conn.prepareStatement("DELETE FROM sync_events WHERE user_id = ?").use { ps ->
                ps.setString(1, userId.toString())
                ps.executeUpdate()
            }
            conn.prepareStatement(
                """
                INSERT INTO sync_resets (user_id, seq) VALUES (?, ?)
                ON CONFLICT (user_id) DO UPDATE SET seq = excluded.seq
                """.trimIndent()
            ).use { ps ->
                ps.setString(1, userId.toString())
                ps.setLong(2, seq)
                ps.executeUpdate()
            }
            check(putCheckpoint(conn, userId, seq, stateJson))
            conn.commit()
            seq
        } catch (e: Exception) {
            conn.rollback()
            throw e
        } finally {
            conn.autoCommit = true
        }
    }

    /** The single latest checkpoint of the user; null when none was stored yet. */
    fun latestCheckpoint(userId: UUID): StoredCheckpoint? = withConnection { conn ->
        conn.prepareStatement(
            "SELECT seq, state_json FROM sync_checkpoints WHERE user_id = ?"
        ).use { ps ->
            ps.setString(1, userId.toString())
            ps.executeQuery().use { rs ->
                if (!rs.next()) null else StoredCheckpoint(
                    seq = rs.getLong("seq"),
                    stateJson = rs.getString("state_json")
                )
            }
        }
    }

    /**
     * Store/overwrite the user's single checkpoint row. False, and nothing is
     * stored, when it predates the last override: it describes deleted data.
     */
    fun putCheckpoint(userId: UUID, seq: Long, stateJson: String): Boolean =
        withConnection { conn -> putCheckpoint(conn, userId, seq, stateJson) }

    private fun putCheckpoint(conn: java.sql.Connection, userId: UUID, seq: Long, stateJson: String): Boolean =
        conn.prepareStatement(
            """
            INSERT INTO sync_checkpoints (user_id, seq, state_json, updated_at)
            SELECT ?, ?, ?, ?
            WHERE NOT EXISTS (SELECT 1 FROM sync_resets WHERE user_id = ? AND seq > ?)
            ON CONFLICT (user_id) DO UPDATE
            SET seq = excluded.seq, state_json = excluded.state_json, updated_at = excluded.updated_at
            """.trimIndent()
        ).use { ps ->
            ps.setString(1, userId.toString())
            ps.setLong(2, seq)
            ps.setString(3, stateJson)
            ps.setLong(4, System.currentTimeMillis())
            ps.setString(5, userId.toString())
            ps.setLong(6, seq)
            ps.executeUpdate() == 1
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

/**
 * True for integrity violations. The SQLite driver reports them by error code
 * only: no SQLState, no SQLIntegrityConstraintViolationException.
 */
private val SQLException.isConstraintViolation: Boolean
    get() = errorCode == SQLiteErrorCode.SQLITE_CONSTRAINT.code

/** How long a write waits for its turn before giving up. */
private const val BUSY_TIMEOUT_MS = 5_000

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
