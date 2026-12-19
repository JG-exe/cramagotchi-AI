package com.cramagotchi.sync

import com.cramagotchi.export.TsExport
import kotlinx.serialization.Serializable

/**
 * Wire envelope for both directions (docs/PHASE3-ACCOUNTS-SYNC.md).
 * [seq] is assigned by the server on delivery/broadcast and is null on
 * client → server pushes (the ack carries it back).
 */
@TsExport
@Serializable
data class SyncEnvelope(
    val seq: Long? = null,
    val event: SyncEvent
)

/** Server ack for a pushed event: the event id and its assigned sequence. */
@TsExport
@Serializable
data class SyncAck(
    val eventId: String,
    val seq: Long
)
