package com.cramagotchi.sync

import com.cramagotchi.export.TsExport
import com.cramagotchi.model.Exam
import com.cramagotchi.model.StudyTask
import kotlinx.serialization.Serializable

/**
 * The unit of cross-device sync (docs/PHASE3-ACCOUNTS-SYNC.md). Devices push
 * domain events, never full state; the server sequences and broadcasts them.
 * Every event is idempotent by [eventId] and carries [clientTs] for
 * last-write-wins conflict resolution.
 */
@TsExport
@Serializable
sealed interface SyncEvent {
    /** UUID, generated on the originating device. */
    val eventId: String

    /** Epoch millis — used for LWW on editable entities. */
    val clientTs: Double
}

@TsExport
@Serializable
data class TaskAdded(
    override val eventId: String,
    override val clientTs: Double,
    val task: StudyTask
) : SyncEvent

/**
 * Carries the awarded XP so every device grants the same amount —
 * estimation-based XP is computed once, on the completing device.
 * Timer state (EATING/SLEEPING) is NOT an event: every device derives the
 * identical sleep window from [completedAt]/[awardedXp] via evaluateTime.
 */
@TsExport
@Serializable
data class TaskCompleted(
    override val eventId: String,
    override val clientTs: Double,
    val taskId: String,
    val awardedXp: Int,
    val completedAt: Double
) : SyncEvent

@TsExport
@Serializable
data class TaskEdited(
    override val eventId: String,
    override val clientTs: Double,
    val task: StudyTask
) : SyncEvent

@TsExport
@Serializable
data class TaskDeleted(
    override val eventId: String,
    override val clientTs: Double,
    val taskId: String
) : SyncEvent

@TsExport
@Serializable
data class ExamAdded(
    override val eventId: String,
    override val clientTs: Double,
    val exam: Exam
) : SyncEvent

@TsExport
@Serializable
data class ExamEdited(
    override val eventId: String,
    override val clientTs: Double,
    val exam: Exam
) : SyncEvent

@TsExport
@Serializable
data class ExamDeleted(
    override val eventId: String,
    override val clientTs: Double,
    val examId: String
) : SyncEvent

@TsExport
@Serializable
data class MonsterRenamed(
    override val eventId: String,
    override val clientTs: Double,
    val name: String
) : SyncEvent
