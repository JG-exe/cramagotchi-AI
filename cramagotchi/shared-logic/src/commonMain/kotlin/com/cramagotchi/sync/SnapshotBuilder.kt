package com.cramagotchi.sync

import com.cramagotchi.export.TsExport
import com.cramagotchi.model.AppState

/**
 * Builds the shareable [PlayerSnapshot] from game state. Pure mapping — no
 * IO, no game rules; the engine stays the only owner of state semantics.
 */
@TsExport
object SnapshotBuilder {

    /**
     * Map the current state onto the public snapshot: the active monster
     * becomes the (stage name, hue) descriptor, the gallery is copied as-is,
     * and [now] stamps [PlayerSnapshot.updatedAt].
     */
    fun build(state: AppState, code: String, displayName: String, now: Double): PlayerSnapshot =
        PlayerSnapshot(
            code = code,
            displayName = displayName,
            currentStage = state.monster.stage.name,
            currentHue = state.monster.hue ?: 0,
            collection = state.collection.toList(),
            updatedAt = now
        )
}
