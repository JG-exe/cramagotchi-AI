package com.cramagotchi.sync

import kotlinx.serialization.SerializationException
import kotlinx.serialization.builtins.ListSerializer
import kotlinx.serialization.json.Json
import kotlinx.serialization.Serializable

/** One queued outbound event: pending (seq = null) or server-acked. */
@Serializable
data class OutboxEntry(
    /** Server-assigned sequence once acked; null while pending. */
    val seq: Long? = null,
    val envelope: SyncEnvelope
)

/**
 * Locally produced events not yet acknowledged by the server
 * (docs/PHASE3-ACCOUNTS-SYNC.md). The outbox survives restarts: it
 * serialises through kotlinx.serialization and is restored on boot.
 *
 * The codec is total: any malformed input yields an empty queue instead of
 * throwing — a corrupted localStorage blob must never block the app from
 * booting.
 */
object SyncOutboxCodec {
    private val json = Json { ignoreUnknownKeys = true }
    private val serializer = ListSerializer(OutboxEntry.serializer())

    /** Serialise the full outbox to JSON for localStorage. */
    fun serialize(entries: List<OutboxEntry>): String = json.encodeToString(serializer, entries)

    /** Restore the outbox from its JSON form; malformed input yields an empty queue. */
    fun deserialize(json: String): List<OutboxEntry> = try {
        this.json.decodeFromString(serializer, json)
    } catch (_: SerializationException) {
        emptyList()
    } catch (_: IllegalArgumentException) {
        emptyList()
    }
}
