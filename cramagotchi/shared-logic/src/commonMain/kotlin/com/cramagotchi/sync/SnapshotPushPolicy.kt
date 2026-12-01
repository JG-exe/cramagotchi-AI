package com.cramagotchi.sync

import com.cramagotchi.export.TsExport
import com.cramagotchi.model.AppState

/**
 * The store-side push trigger (phase 2, docs/PHASE2-BACKEND.md): snapshots
 * are pushed on boot (after offline-recovery evaluation) and whenever the
 * gallery GROWS — a graduation retired a new monster. Every other mutation
 * is irrelevant to the server, so the policy is a pure length comparison the
 * store re-checks after each state mutation; the pushed baseline is tracked
 * by the caller (lastPushedCollectionSize).
 */
@TsExport
object SnapshotPushPolicy {

    /** True only when the gallery has grown past everything already pushed. */
    fun shouldPush(lastPushedCollectionSize: Int, state: AppState): Boolean =
        state.collection.size > lastPushedCollectionSize
}
