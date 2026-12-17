package com.cramagotchi.sync

import com.cramagotchi.engine.CramagotchiEngine
import com.cramagotchi.model.AppState
import com.cramagotchi.model.EvolutionStage
import com.cramagotchi.model.Exam
import com.cramagotchi.model.ExamKind
import com.cramagotchi.model.MonsterState
import com.cramagotchi.model.MonsterStatus
import com.cramagotchi.model.StudyTask
import com.cramagotchi.model.TaskWeight
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
import kotlin.test.assertTrue

/**
 * TDD suite for `SyncReducer.apply(state, event)` (docs/PHASE3-ACCOUNTS-SYNC.md).
 *
 * Contract under review — the reducer is pure and deterministic, and replaying
 * the same event log on any device converges to the identical AppState:
 *  - `TaskCompleted` awards the event's `awardedXp` exactly once (replay of the
 *    same event is a no-op) and stamps the monster's `lastFedAt` from
 *    `completedAt`; timer state (EATING/SLEEPING) is derived, never an event.
 *  - Replay of a full event log on two independently constructed identical
 *    AppStates yields identical states, including after `evaluateTime`.
 *  - Editable entities resolve conflicts last-write-wins by `clientTs`
 *    (`TaskEdited`, `MonsterRenamed`): the newer edit wins regardless of
 *    arrival order, so both orders converge.
 *  - Events for missing entities are full no-ops (that is what keeps replays
 *    safe while catch-up merging happens in the sync client, not here).
 *  - `TaskAdded` with an existing id is a no-op (idempotency by eventId/id).
 */
class SyncReducerTest {

    // ── deterministic fixtures (no clocks, no randomness) ────────

    private val baseTime = 1_700_000_000_000.0
    private val fedAt = 1_699_999_000_000.0

    /** State with one uncompleted MEAL task and an idle, unfed monster. */
    private fun singleTaskState(): AppState = AppState(
        tasks = arrayOf(
            StudyTask(
                id = "task-1",
                title = "Read chapter 4",
                weight = TaskWeight.MEAL,
                createdAt = fedAt
            )
        ),
        monster = MonsterState(
            name = "Munch",
            xp = 10,
            stage = EvolutionStage.EGG,
            status = MonsterStatus.IDLE,
            lastFedAt = fedAt,
            hue = 42
        )
    )

    /** Empty state: idle monster, no tasks, no exams. */
    private fun seedState(): AppState = AppState(
        tasks = emptyArray(),
        monster = MonsterState(
            name = "Munch",
            xp = 0,
            stage = EvolutionStage.EGG,
            status = MonsterStatus.IDLE,
            lastFedAt = 500.0,
            hue = 7
        ),
        exams = emptyList()
    )

    /**
     * Structural equality for [AppState]: its `tasks` field is an
     * `Array<StudyTask>`, whose data-class `equals` is reference-based, so
     * field-by-field comparison is required.
     */
    private fun assertStatesEqual(expected: AppState, actual: AppState) {
        assertEquals(expected.schemaVersion, actual.schemaVersion)
        assertEquals(expected.tasks.size, actual.tasks.size)
        expected.tasks.forEachIndexed { index, task ->
            assertEquals(task, actual.tasks[index], "tasks[$index] differs")
        }
        assertEquals(expected.monster, actual.monster)
        assertEquals(expected.examDateIso, actual.examDateIso)
        assertEquals(expected.exams, actual.exams)
        assertEquals(expected.collection, actual.collection)
    }

    /** Fold a log of events onto a state, in order. */
    private fun replay(state: AppState, events: List<SyncEvent>): AppState =
        events.fold(state) { current, event -> SyncReducer.apply(current, event) }

    // ── 1. TaskCompleted awards XP exactly once ──────────────────

    @Test
    fun testReducerAppliesTaskCompletedAndAwardsXpOnce() {
        val state = singleTaskState()
        val event = TaskCompleted(
            eventId = "evt-complete-1",
            clientTs = baseTime,
            taskId = "task-1",
            awardedXp = 25,
            completedAt = baseTime
        )

        val afterFirst = SyncReducer.apply(state, event)

        // The task is completed and the event's XP is awarded exactly once.
        val completedTask = afterFirst.tasks.single { it.id == "task-1" }
        assertTrue(completedTask.completed, "task must be marked completed")
        assertEquals(25, completedTask.awardedXp, "awardedXp must come from the event")
        assertEquals(35, afterFirst.monster.xp, "XP must be awarded exactly once (10 + 25)")
        // Feeding is stamped from the event's completedAt.
        assertEquals(baseTime, afterFirst.monster.lastFedAt, "lastFedAt must equal completedAt")
        // Timer state is derived, not carried: the monster starts its eating phase.
        assertEquals(MonsterStatus.EATING, afterFirst.monster.status)
        assertNotEquals(null, afterFirst.monster.eatingUntil, "eatingUntil must be derived from completedAt")

        // Derived timers converge through the engine: still EATING shortly
        // after completion, SLEEPING once the eating window has elapsed.
        assertEquals(
            MonsterStatus.EATING,
            CramagotchiEngine.evaluateTime(afterFirst, baseTime + 2_000.0).monster.status
        )
        assertEquals(
            MonsterStatus.SLEEPING,
            CramagotchiEngine.evaluateTime(afterFirst, baseTime + 10_000.0).monster.status
        )

        // Replaying the same event is a full no-op: XP must not be awarded twice.
        val afterSecond = SyncReducer.apply(afterFirst, event)
        assertStatesEqual(afterFirst, afterSecond)
    }

    // ── 2. Replay converges to an identical state ────────────────

    @Test
    fun testReplayConvergesToIdenticalState() {
        val log = listOf<SyncEvent>(
            TaskAdded(
                eventId = "evt-add-1",
                clientTs = 1_000.0,
                task = StudyTask(id = "task-1", title = "Alpha", weight = TaskWeight.SNACK, createdAt = 1_000.0)
            ),
            TaskAdded(
                eventId = "evt-add-2",
                clientTs = 1_100.0,
                task = StudyTask(id = "task-2", title = "Beta", weight = TaskWeight.MEAL, createdAt = 1_100.0)
            ),
            TaskCompleted(eventId = "evt-complete-1", clientTs = 1_200.0, taskId = "task-1", awardedXp = 10, completedAt = 1_200.0),
            TaskCompleted(eventId = "evt-complete-2", clientTs = 1_300.0, taskId = "task-2", awardedXp = 15, completedAt = 1_300.0),
            MonsterRenamed(eventId = "evt-rename-1", clientTs = 1_400.0, name = "Sparky"),
            ExamAdded(
                eventId = "evt-exam-1",
                clientTs = 1_500.0,
                exam = Exam(id = "exam-1", subjectTag = "Math", dateIso = "2024-01-10", timeIso = "09:00", kind = ExamKind.EXAM)
            )
        )

        // Two independently constructed, identical starting states.
        val deviceA = replay(seedState(), log)
        val deviceB = replay(seedState(), log)

        assertStatesEqual(deviceA, deviceB)

        // Derived timers converge too: same timestamp, same evaluation.
        val evaluatedA = CramagotchiEngine.evaluateTime(deviceA, 5_000.0)
        val evaluatedB = CramagotchiEngine.evaluateTime(deviceB, 5_000.0)
        assertStatesEqual(evaluatedA, evaluatedB)
    }

    // ── 3. Last-write-wins on concurrent task edits ──────────────

    @Test
    fun testLastWriteWinsOnConcurrentTaskEdit() {
        fun stateWithTask(): AppState = AppState(
            tasks = arrayOf(
                StudyTask(id = "task-1", title = "Original", weight = TaskWeight.SNACK, createdAt = 500.0)
            ),
            monster = MonsterState(
                name = "Munch",
                xp = 0,
                stage = EvolutionStage.EGG,
                status = MonsterStatus.IDLE,
                lastFedAt = 500.0,
                hue = 7
            )
        )

        val newerEdit = TaskEdited(
            eventId = "evt-edit-newer",
            clientTs = 2_000.0,
            task = StudyTask(
                id = "task-1",
                title = "Newer title",
                weight = TaskWeight.MEAL,
                createdAt = 500.0,
                estimatedMinutes = 30.0
            )
        )
        val olderEdit = TaskEdited(
            eventId = "evt-edit-older",
            clientTs = 1_000.0,
            task = StudyTask(id = "task-1", title = "Older title", weight = TaskWeight.SNACK, createdAt = 500.0)
        )

        // Newer edit first, stale edit second: the newer edit wins.
        val newerFirst = replay(stateWithTask(), listOf(newerEdit, olderEdit))
        val taskNewerFirst = newerFirst.tasks.single { it.id == "task-1" }
        assertEquals("Newer title", taskNewerFirst.title, "the newer edit must win")
        assertEquals(TaskWeight.MEAL, taskNewerFirst.weight)
        assertEquals(30.0, taskNewerFirst.estimatedMinutes)

        // Reversed arrival (older first): the replay converges to the same
        // final state — the newer edit still wins.
        val olderFirst = replay(stateWithTask(), listOf(olderEdit, newerEdit))
        assertStatesEqual(newerFirst, olderFirst)
    }

    // ── 4. Events for missing entities are no-ops ────────────────

    @Test
    fun testReducerIgnoresEventsForMissingEntities() {
        // TaskCompleted for an unknown task: full no-op (XP unchanged,
        // monster untouched).
        val taskless = seedState()
        val completedMissing = SyncReducer.apply(
            taskless,
            TaskCompleted(eventId = "evt-missing-1", clientTs = 1_000.0, taskId = "task-404", awardedXp = 25, completedAt = 1_200.0)
        )
        assertStatesEqual(taskless, completedMissing)
        assertEquals(0, completedMissing.monster.xp, "XP must be unchanged")
        assertEquals(MonsterStatus.IDLE, completedMissing.monster.status, "monster must be untouched")

        // ExamDeleted for an unknown exam id: no-op.
        val withExam = seedState().copy(
            exams = listOf(Exam(id = "exam-1", subjectTag = "Math", dateIso = "2024-01-10"))
        )
        val examDeletedMissing = SyncReducer.apply(
            withExam,
            ExamDeleted(eventId = "evt-missing-2", clientTs = 1_000.0, examId = "exam-404")
        )
        assertStatesEqual(withExam, examDeletedMissing)

        // TaskDeleted for an unknown task id: no-op.
        val taskDeletedMissing = SyncReducer.apply(
            withExam,
            TaskDeleted(eventId = "evt-missing-3", clientTs = 1_000.0, taskId = "task-404")
        )
        assertStatesEqual(withExam, taskDeletedMissing)
    }

    // ── 5. TaskAdded with an existing id is a no-op ──────────────

    @Test
    fun testTaskAddedWithExistingIdIsNoOp() {
        val state = singleTaskState()
        val duplicateAdd = SyncReducer.apply(
            state,
            TaskAdded(
                eventId = "evt-dup-1",
                clientTs = 1_000.0,
                task = StudyTask(id = "task-1", title = "Impostor", weight = TaskWeight.MEAL, createdAt = 900.0)
            )
        )

        assertStatesEqual(state, duplicateAdd)
        assertEquals(1, duplicateAdd.tasks.size, "duplicate TaskAdded must not add a second task")
        assertEquals("Read chapter 4", duplicateAdd.tasks[0].title, "the existing task must be kept")
    }

    // ── 6. MonsterRenamed resolves last-write-wins ───────────────

    @Test
    fun testMonsterRenamedLastWriteWins() {
        fun seed(): AppState = seedState()

        val newerRename = MonsterRenamed(eventId = "evt-rename-newer", clientTs = 2_000.0, name = "Newer")
        val olderRename = MonsterRenamed(eventId = "evt-rename-older", clientTs = 1_000.0, name = "Older")

        // Newer rename first, stale rename second: the newer name wins.
        val newerFirst = replay(seed(), listOf(newerRename, olderRename))
        assertEquals("Newer", newerFirst.monster.name, "the newer rename must win")
        assertEquals(500.0, newerFirst.monster.lastFedAt, "a rename must not touch feeding state")

        // Reversed arrival: the replay converges to the same final state.
        val olderFirst = replay(seed(), listOf(olderRename, newerRename))
        assertEquals("Newer", olderFirst.monster.name)
        assertStatesEqual(newerFirst, olderFirst)
    }
}
