package com.cramagotchi.sync

import com.cramagotchi.model.AppState

/**
 * Applies one remote [SyncEvent] to local state (docs/PHASE3-ACCOUNTS-SYNC.md).
 * Pure and deterministic: replaying the same event log in sequence order on
 * any device yields the identical AppState.
 *
 * Contract (tested in SyncReducerTest — implementation is review-gated):
 * - TaskAdded with an existing id is a no-op (idempotency).
 * - TaskCompleted on an already-completed task is a no-op; otherwise it
 *   awards the event's XP exactly once and stamps lastFedAt from completedAt.
 * - TaskEdited / ExamEdited / MonsterRenamed apply only if the incoming
 *   clientTs is newer than the entity's last recorded edit (LWW).
 * - Out-of-order arrival still converges once the gap arrives.
 */
object SyncReducer {
    fun apply(state: AppState, event: SyncEvent): AppState {
        throw NotImplementedError("Sync-domain implementation (review-gated): SyncReducer.apply")
    }
}
