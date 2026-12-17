package com.cramagotchi.sync

import kotlinx.serialization.Serializable

/**
 * Locally produced events not yet acknowledged by the server
 * (docs/PHASE3-ACCOUNTS-SYNC.md). The outbox survives restarts: it
 * serialises through kotlinx.serialization and is restored on boot.
 */
@Serializable
data class OutboxEntry(
    /** Server-assigned sequence once acked; null while pending. */
    val seq: Long? = null,
    val envelope: SyncEnvelope
)

/**
 * Queue semantics (tested in SyncOutboxTest — implementation is
 * review-gated): append preserves order, drain removes exactly the acked
 * prefix, and a serialize/deserialize roundtrip restores the queue
 * verbatim so events survive a browser restart.
 */
object SyncOutboxCodec {
    /** Serialise the full outbox to JSON for localStorage. */
    fun serialize(entries: List<OutboxEntry>): String {
        throw NotImplementedError("Sync-domain implementation (review-gated): SyncOutboxCodec.serialize")
    }

    /** Restore the outbox from its JSON form; malformed input yields an empty queue. */
    fun deserialize(json: String): List<OutboxEntry> {
        throw NotImplementedError("Sync-domain implementation (review-gated): SyncOutboxCodec.deserialize")
    }
}
