package com.cramagotchi.engine

import com.cramagotchi.model.*
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull

/**
 * TDD Test Suite for break-length semantics: a SNACK earns a short study
 * break (5 min), a MEAL keeps the long one (20 min), and a sleeping
 * monster's block is never shortened or lengthened by later snacking.
 * Written FIRST — must be reviewed before implementation.
 *
 * Contract under test:
 * - `MonsterState.sleepBlockMs` records the total length (eat + sleep) of
 *   the sleep block started by the feeding completion; null on legacy
 *   saves until the next feed.
 * - SNACK → 303_000 ms total (3 s eating + 5 min sleeping).
 * - MEAL → 1_203_000 ms total (3 s eating + 20 min sleeping).
 * - Early deadline finish counts as a full MEAL-length break.
 * - Completing tasks while SLEEPING preserves sleepUntil AND sleepBlockMs.
 * - evaluateTime never fabricates a sleepBlockMs for legacy (null) states.
 */
class BreakLengthTest {

    // ── Helpers ──────────────────────────────────────────────

    private val baseTime = 1_700_000_000_000.0

    private fun freshState(now: Double = baseTime): AppState =
        CramagotchiEngine.createInitialState("Munch", now)

    private fun stateWithTask(
        weight: TaskWeight,
        now: Double = baseTime,
    ): AppState {
        val withTask = CramagotchiEngine.addTask(
            state = freshState(now),
            title = if (weight == TaskWeight.SNACK) "Quick Review" else "Chapter Reading",
            weight = weight,
            now = now,
        )
        return withTask
    }

    // ── Snack: short study break ─────────────────────────────

    @Test
    fun snackCompletesIntoAShortFiveMinuteBreak() {
        val T = baseTime
        val withTask = stateWithTask(TaskWeight.SNACK, T)

        val fed = CramagotchiEngine.completeTask(withTask, withTask.tasks[0].id, T)

        assertEquals(MonsterStatus.EATING, fed.monster.status)
        assertEquals(T + 3_000.0, fed.monster.eatingUntil, "Eating phase is unchanged: 3 s")
        assertEquals(T + 303_000.0, fed.monster.sleepUntil, "SNACK break: 3 s eating + 5 min sleeping")
        assertEquals(303_000.0, fed.monster.sleepBlockMs, "Block length is recorded for the break timer")
    }

    @Test
    fun snackBreakWakesAfterFiveMinutes() {
        val T = baseTime
        val withTask = stateWithTask(TaskWeight.SNACK, T)
        val fed = CramagotchiEngine.completeTask(withTask, withTask.tasks[0].id, T)

        // Still eating right at the 3 s mark
        val atEatEnd = CramagotchiEngine.evaluateTime(fed, T + 2_999.0)
        assertEquals(MonsterStatus.EATING, atEatEnd.monster.status)

        // Asleep through the 5-minute break
        val asleep = CramagotchiEngine.evaluateTime(fed, T + 3_001.0)
        assertEquals(MonsterStatus.SLEEPING, asleep.monster.status)
        val nearEnd = CramagotchiEngine.evaluateTime(fed, T + 302_999.0)
        assertEquals(MonsterStatus.SLEEPING, nearEnd.monster.status)

        // Awake after the short break
        val awake = CramagotchiEngine.evaluateTime(fed, T + 303_001.0)
        assertEquals(MonsterStatus.IDLE, awake.monster.status, "SNACK break ends after 5 minutes")
    }

    // ── Meal: the long break is unchanged ────────────────────

    @Test
    fun mealCompletesIntoATwentyMinuteBreak() {
        val T = baseTime
        val withTask = stateWithTask(TaskWeight.MEAL, T)

        val fed = CramagotchiEngine.completeTask(withTask, withTask.tasks[0].id, T)

        assertEquals(T + 1_203_000.0, fed.monster.sleepUntil, "MEAL break: 3 s eating + 20 min sleeping")
        assertEquals(1_203_000.0, fed.monster.sleepBlockMs, "Block length is recorded for the break timer")
    }

    // ── Anti-distraction: sleeping blocks keep their length ──

    @Test
    fun snackingDuringAMealBreakDoesNotShortenOrExtendIt() {
        val T = baseTime
        val withTask = stateWithTask(TaskWeight.MEAL, T)
        val fed = CramagotchiEngine.completeTask(withTask, withTask.tasks[0].id, T)
        // Past the eating phase: the break is properly underway.
        val sleeping = CramagotchiEngine.evaluateTime(fed, T + 3_001.0)

        // Complete a SNACK mid-break (anti-distraction: XP banks, timer untouched)
        val snackTask = CramagotchiEngine.addTask(
            state = sleeping,
            title = "Bonus Flashcards",
            weight = TaskWeight.SNACK,
            now = T + 500_000.0,
        )
        val updated = CramagotchiEngine.completeTask(
            snackTask, snackTask.tasks.last().id, T + 500_000.0,
        )

        assertEquals(T + 1_203_000.0, updated.monster.sleepUntil, "sleepUntil must remain unchanged")
        assertEquals(1_203_000.0, updated.monster.sleepBlockMs, "Block length must remain the meal's 20 min")
    }

    @Test
    fun aMealDuringASnackBreakDoesNotExtendIt() {
        val T = baseTime
        val withTask = stateWithTask(TaskWeight.SNACK, T)
        val fed = CramagotchiEngine.completeTask(withTask, withTask.tasks[0].id, T)
        // Past the eating phase: the break is properly underway.
        val sleeping = CramagotchiEngine.evaluateTime(fed, T + 3_001.0)

        val mealTask = CramagotchiEngine.addTask(
            state = sleeping,
            title = "Big Chapter",
            weight = TaskWeight.MEAL,
            now = T + 100_000.0,
        )
        val updated = CramagotchiEngine.completeTask(
            mealTask, mealTask.tasks.last().id, T + 100_000.0,
        )

        assertEquals(T + 303_000.0, updated.monster.sleepUntil, "sleepUntil must remain unchanged")
        assertEquals(303_000.0, updated.monster.sleepBlockMs, "Block length must remain the snack's 5 min")
    }

    // ── Early deadline finish: full-length break ─────────────

    @Test
    fun earlyDeadlineFinishTakesTheFullMealLengthBreak() {
        val T = baseTime
        val state = CramagotchiEngine.addExam(
            freshState(T),
            "HISTORY",
            "2030-01-15",
            T,
        )
        val examId = state.exams[0].id

        val finished = CramagotchiEngine.finishExam(state, examId, T + 1_000.0)

        assertEquals(T + 1_000.0 + 1_203_000.0, finished.monster.sleepUntil)
        assertEquals(1_203_000.0, finished.monster.sleepBlockMs)
    }

    // ── Legacy saves ─────────────────────────────────────────

    @Test
    fun legacySleepingStateKeepsNullBlockUntilTheNextFeed() {
        val T = baseTime
        // A pre-break-timer save: sleeping, but no recorded block length.
        val legacy = freshState(T).copy(
            monster = freshState(T).monster.copy(
                status = MonsterStatus.SLEEPING,
                sleepUntil = T + 1_000_000.0,
                sleepBlockMs = null,
            ),
        )

        val evaluated = CramagotchiEngine.evaluateTime(legacy, T + 500.0)

        assertEquals(MonsterStatus.SLEEPING, evaluated.monster.status)
        assertNull(evaluated.monster.sleepBlockMs, "evaluateTime must not fabricate a block length")
        assertEquals(T + 1_000_000.0, evaluated.monster.sleepUntil)
    }
}
