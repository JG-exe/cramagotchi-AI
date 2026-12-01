package com.cramagotchi.sync

import com.cramagotchi.export.TsExport
import com.cramagotchi.model.CollectedMonster
import kotlinx.serialization.Serializable

/**
 * The public snapshot a device pushes to the server for collection sharing
 * (phase 2, docs/PHASE2-BACKEND.md). Deliberately light: retired monsters and
 * a current-monster descriptor only — no XP, no awardedXp, no tasks, no stats,
 * no leaderboard. Comparison is celebration, not competition.
 */
@TsExport
@Serializable
data class PlayerSnapshot(
    /** The owner's friend code — the identity the server stores this under. */
    val code: String,
    val displayName: String,
    /** Name of the active monster's [com.cramagotchi.model.EvolutionStage]. */
    val currentStage: String,
    /** Active creature's tint (∈ 0..359); 0 on legacy hue-less saves. */
    val currentHue: Int,
    /** Retired monsters — reused from the game model as-is. */
    val collection: List<CollectedMonster>,
    /** Epoch millis of the push, set by the pushing device. */
    val updatedAt: Double
)
