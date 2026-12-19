package com.cramagotchi.sync

import kotlinx.serialization.SerializationException
import kotlinx.serialization.builtins.ListSerializer
import kotlinx.serialization.json.Json
import kotlinx.serialization.Serializable
import com.cramagotchi.export.TsExport

/** One queued outbound event: pending (seq = null) or server-acked. */
@TsExport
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
@TsExport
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

    /**
     * JS-boundary variants: exported functions cannot be overloaded, and the
     * web client passes plain JS arrays (a `List` parameter would throw
     * ClassCastException at the call boundary). Same total, silent-failure
     * contract as their [List]-based counterparts.
     */
    fun serializeArray(entries: Array<OutboxEntry>): String = serialize(entries.toList())

    fun deserializeArray(json: String): Array<OutboxEntry> = deserialize(json).toTypedArray()
}
