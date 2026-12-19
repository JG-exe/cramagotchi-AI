package com.cramagotchi.sync

import com.cramagotchi.engine.CramagotchiEngine
import com.cramagotchi.export.TsExport
import com.cramagotchi.model.AppState

/**
 * Applies one remote [SyncEvent] to local state (docs/PHASE3-ACCOUNTS-SYNC.md).
 * Pure and deterministic: replaying the same event log in sequence order on
 * any device yields the identical AppState.
 *
 * Contract:
 * - TaskAdded with an existing id is a no-op (idempotency).
 * - TaskCompleted on an already-completed (or missing) task is a no-op;
 *   otherwise the event's XP is awarded exactly once through
 *   [CramagotchiEngine.completeTaskWithXp], which stamps lastFedAt from the
 *   event's completedAt so every device derives the identical sleep window.
 * - ExamDeleted carrying XP (an early finish) awards it once, with the removal.
 * - Either can graduate the monster; [EventRoll] then decides colour and pose,
 *   the same on every device.
 * - TaskEdited / ExamEdited / MonsterRenamed apply only if the incoming
 *   clientTs is newer than the entity's last recorded edit (LWW; the stamp
 *   lives on the entity: editedAt / renamedAt, falling back to createdAt).
 * - Events naming missing entities are full no-ops — safe under redelivery
 *   and out-of-order arrival; ordered replay is the source of truth.
 */
@TsExport
object SyncReducer {
    fun apply(state: AppState, event: SyncEvent): AppState = when (event) {
        is TaskAdded -> applyTaskAdded(state, event)
        is TaskCompleted -> CramagotchiEngine.completeTaskWithXp(
            state, event.taskId, event.awardedXp, event.completedAt, EventRoll.rollFor(event.eventId)
        )
        is TaskEdited -> applyTaskEdited(state, event)
        is TaskDeleted -> state.copy(
            tasks = state.tasks.filter { it.id != event.taskId }.toTypedArray()
        )
        is ExamAdded -> if (state.exams.any { it.id == event.exam.id }) state
        else state.copy(exams = state.exams + event.exam)
        is ExamEdited -> applyExamEdited(state, event)
        is ExamDeleted -> event.awardedXp?.let { xp ->
            CramagotchiEngine.finishExamWithXp(
                state, event.examId, xp, event.finishedAt ?: event.clientTs, EventRoll.rollFor(event.eventId)
            )
        } ?: CramagotchiEngine.removeExam(state, event.examId)
        is MonsterRenamed -> applyMonsterRenamed(state, event)
    }

    private fun applyTaskAdded(state: AppState, event: TaskAdded): AppState {
        if (state.tasks.any { it.id == event.task.id }) return state // idempotency
        return state.copy(tasks = state.tasks + event.task)
    }

    private fun applyTaskEdited(state: AppState, event: TaskEdited): AppState {
        val index = state.tasks.indexOfFirst { it.id == event.task.id }
        if (index == -1) return state
        val current = state.tasks[index]
        if (event.clientTs <= (current.editedAt ?: current.createdAt)) return state // LWW
        // Replace the editable fields, keep identity + completion state, restamp LWW.
        val edited = event.task.copy(
            id = current.id,
            completed = current.completed,
            completedAt = current.completedAt,
            awardedXp = current.awardedXp,
            editedAt = event.clientTs
        )
        val tasks = state.tasks.copyOf()
        tasks[index] = edited
        return state.copy(tasks = tasks)
    }

    private fun applyExamEdited(state: AppState, event: ExamEdited): AppState {
        val index = state.exams.indexOfFirst { it.id == event.exam.id }
        if (index == -1) return state
        val current = state.exams[index]
        if (event.clientTs <= (current.editedAt ?: 0.0)) return state // LWW
        val edited = event.exam.copy(id = current.id, editedAt = event.clientTs)
        return state.copy(
            exams = state.exams.toMutableList().also { it[index] = edited }
        )
    }

    private fun applyMonsterRenamed(state: AppState, event: MonsterRenamed): AppState {
        val monster = state.monster
        if (event.clientTs <= (monster.renamedAt ?: 0.0)) return state // LWW
        // A rename only touches the name — an active feed/sleep block is
        // never disturbed, and lastFedAt stays untouched.
        return state.copy(monster = monster.copy(name = event.name, renamedAt = event.clientTs))
    }
}
