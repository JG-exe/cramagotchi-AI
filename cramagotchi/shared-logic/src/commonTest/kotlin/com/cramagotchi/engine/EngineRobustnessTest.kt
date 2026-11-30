package com.cramagotchi.engine

import com.cramagotchi.model.*
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull
import kotlin.test.assertTrue

/**
 * Robustness suite for the feeding state machine, written after an
 * adversarial review flagged three holes:
 *
 * 1. The anti-distraction contract ("the in-flight block is never
 *    shortened or lengthened by later completions") only guarded the
 *    SLEEPING phase — completing a task during the 3 s EATING window
 *    restarted the cycle and could shorten an in-flight meal break.
 * 2. A save with an active status but a null deadline (corrupt or
 *    partially-written legacy state) stayed stuck in that status forever.
 * 3. The graduation roster dedupe keyed on hue, so two legitimately
 *    different graduations rolling the same hue silently dropped a
 *    collectible.
 *
 * Contract under test:
 * - Completing tasks while EATING banks XP and preserves the in-flight
 *   eatingUntil/sleepUntil/sleepBlockMs — exactly like SLEEPING.
 * - evaluateTime repairs impossible states: EATING with no deadline
 *   resolves onward; SLEEPING with no deadline wakes; stale deadlines on
 *   a non-EATING/non-SLEEPING monster are cleared.
 * - sleepBlockMs is cleared when the block ends, never leaks onto an
 *   awake monster or a freshly-spawned egg.
 * - addTask sanitizes non-positive/NaN estimates (matching updateTask).
 * - Every graduation appends its retiree, even on a hue collision.
 */
class EngineRobustnessTest {

    // ── Helpers ──────────────────────────────────────────────

    private val baseTime = 1_700_000_000_000.0

    private fun freshState(now: Double = baseTime): AppState =
        CramagotchiEngine.createInitialState("Munch", now)

    private fun withTask(state: AppState, weight: TaskWeight, now: Double = baseTime): AppState =
        CramagotchiEngine.addTask(state, "Task", weight, now)

    private fun eatingAfterMeal(now: Double = baseTime): AppState {
        val state = withTask(freshState(now), TaskWeight.MEAL, now)
        return CramagotchiEngine.completeTask(state, state.tasks[0].id, now)
    }

    private fun eatingAfterSnack(now: Double = baseTime): AppState {
        val state = withTask(freshState(now), TaskWeight.SNACK, now)
        return CramagotchiEngine.completeTask(state, state.tasks[0].id, now)
    }

    // ── EATING window honours the anti-distraction contract ──

    @Test
    fun bankingDuringABlockRefreshesLastFedAt() {
        val T = baseTime
        val sleeping = freshState(T).copy(
            monster = freshState(T).monster.copy(
                status = MonsterStatus.SLEEPING,
                sleepUntil = T + 1_203_000.0,
                sleepBlockMs = 1_203_000.0,
                lastFedAt = T - 100_000_000.0
            )
        )
        val withSnack = withTask(sleeping, TaskWeight.SNACK, T)

        val fed = CramagotchiEngine.completeTask(withSnack, withSnack.tasks[0].id, T + 1_000.0)

        // The student did just study — banking XP counts as feeding for the
        // 24-hour hunger clock, even though the break timer is untouched.
        assertEquals(T + 1_000.0, fed.monster.lastFedAt)
    }

    @Test
    fun snackDuringEatingWindowBanksXpWithoutShorteningTheMealBreak() {
        val T = baseTime
        val eating = eatingAfterMeal(T)
        val withSnack = withTask(eating, TaskWeight.SNACK, T)

        val fed = CramagotchiEngine.completeTask(withSnack, withSnack.tasks[1].id, T + 1_000.0)

        assertEquals(MonsterStatus.EATING, fed.monster.status, "Still eating the original meal")
        assertEquals(T + 3_000.0, fed.monster.eatingUntil, "In-flight eating phase is untouched")
        assertEquals(
            T + 1_203_000.0, fed.monster.sleepUntil,
            "A snack must never shorten an in-flight meal break"
        )
        assertEquals(1_203_000.0, fed.monster.sleepBlockMs, "Block length is preserved")
        assertTrue(fed.monster.xp > eating.monster.xp, "XP is banked")
    }

    @Test
    fun mealDuringEatingWindowDoesNotExtendASnackBreak() {
        val T = baseTime
        val eating = eatingAfterSnack(T)
        val withMeal = withTask(eating, TaskWeight.MEAL, T)

        val fed = CramagotchiEngine.completeTask(withMeal, withMeal.tasks[1].id, T + 1_000.0)

        assertEquals(MonsterStatus.EATING, fed.monster.status)
        assertEquals(T + 303_000.0, fed.monster.sleepUntil, "A meal must not extend an in-flight snack break")
        assertEquals(303_000.0, fed.monster.sleepBlockMs)
        assertTrue(fed.monster.xp > eating.monster.xp, "XP is banked")
    }

    // ── evaluateTime repairs impossible (corrupt/legacy) states ──

    @Test
    fun eatingWithNullDeadlineResolvesIntoItsSleepBlock() {
        val T = baseTime
        val stuck = freshState(T).copy(
            monster = freshState(T).monster.copy(
                status = MonsterStatus.EATING,
                eatingUntil = null,
                sleepUntil = T + 1_203_000.0
            )
        )

        val evaluated = CramagotchiEngine.evaluateTime(stuck, T + 4_000.0)

        assertEquals(MonsterStatus.SLEEPING, evaluated.monster.status, "Falls through to the pending break")
        assertNull(evaluated.monster.eatingUntil)
    }

    @Test
    fun sleepingWithNullDeadlineWakesUp() {
        val T = baseTime
        val stuck = freshState(T).copy(
            monster = freshState(T).monster.copy(
                status = MonsterStatus.SLEEPING,
                sleepUntil = null,
                sleepBlockMs = 1_203_000.0
            )
        )

        val evaluated = CramagotchiEngine.evaluateTime(stuck, T + 1_000.0)

        assertEquals(MonsterStatus.IDLE, evaluated.monster.status, "Never stuck sleeping forever")
        assertNull(evaluated.monster.sleepUntil)
        assertNull(evaluated.monster.sleepBlockMs)
    }

    @Test
    fun hungryMonsterHasStaleDeadlinesCleared() {
        val T = baseTime
        val stale = freshState(T).copy(
            monster = freshState(T).monster.copy(
                status = MonsterStatus.HUNGRY,
                eatingUntil = T + 999_999.0,
                sleepUntil = T + 999_999.0,
                sleepBlockMs = 303_000.0,
                lastFedAt = T - 100_000_000.0
            )
        )

        val evaluated = CramagotchiEngine.evaluateTime(stale, T + 1_000.0)

        assertEquals(MonsterStatus.HUNGRY, evaluated.monster.status)
        assertNull(evaluated.monster.eatingUntil, "Stale eating deadline is repaired")
        assertNull(evaluated.monster.sleepUntil, "Stale sleep deadline is repaired")
        assertNull(evaluated.monster.sleepBlockMs)
    }

    // ── sleepBlockMs lifecycle ───────────────────────────────

    @Test
    fun sleepBlockMsIsClearedWhenTheBreakEnds() {
        val T = baseTime
        val fed = eatingAfterMeal(T)

        val awake = CramagotchiEngine.evaluateTime(fed, T + 1_203_001.0)

        assertEquals(MonsterStatus.IDLE, awake.monster.status)
        assertNull(awake.monster.sleepBlockMs, "Ended block length never leaks onto an awake monster")
    }

    @Test
    fun graduatedEggDoesNotInheritTheRetiredMonstersBlockLength() {
        val T = baseTime
        val closeToGraduation = freshState(T).copy(
            monster = freshState(T).monster.copy(
                xp = 290,
                stage = EvolutionStage.SCHOLAR,
                hue = 42
            ),
            collection = listOf(
                CollectedMonster(
                    speciesId = EvolutionStage.GRADUATED_BEAST.name,
                    hue = 7,
                    collectedAt = T - 500_000.0
                )
            )
        )
        val withMeal = withTask(closeToGraduation, TaskWeight.MEAL, T)

        val graduated = CramagotchiEngine.completeTask(withMeal, withMeal.tasks[0].id, T)

        assertEquals(EvolutionStage.EGG, graduated.monster.stage, "Fresh egg spawned")
        assertNull(graduated.monster.sleepBlockMs, "New egg does not carry the retired monster's block length")
    }

    // ── addTask sanitizes estimates like updateTask ──────────

    @Test
    fun addTaskDropsNonPositiveAndNaNEstimates() {
        val T = baseTime

        for (bad in listOf(-5.0, 0.0, Double.NaN)) {
            val state = CramagotchiEngine.addTask(freshState(T), "Task", TaskWeight.SNACK, T, estimatedMinutes = bad)
            assertNull(state.tasks[0].estimatedMinutes, "estimate $bad must sanitize to null")
        }

        val good = CramagotchiEngine.addTask(freshState(T), "Task", TaskWeight.SNACK, T, estimatedMinutes = 25.0)
        assertEquals(25.0, good.tasks[0].estimatedMinutes)
    }

    // ── graduation roster survives hue collisions ────────────

    @Test
    fun graduationWithSameHueAsAnEarlierRetireeStillAppendsTheNewMonster() {
        val T = baseTime
        // The active monster already rolled hue 7 — same hue as the roster entry.
        val closeToGraduation = freshState(T).copy(
            monster = freshState(T).monster.copy(
                xp = 290,
                stage = EvolutionStage.SCHOLAR,
                hue = 7
            ),
            collection = listOf(
                CollectedMonster(
                    speciesId = EvolutionStage.GRADUATED_BEAST.name,
                    hue = 7,
                    collectedAt = T - 500_000.0
                )
            )
        )
        val withMeal = withTask(closeToGraduation, TaskWeight.MEAL, T)

        val graduated = CramagotchiEngine.completeTask(withMeal, withMeal.tasks[0].id, T)

        assertEquals(2, graduated.collection.size, "A same-hue graduation is a different monster — both are kept")
        assertEquals(
            T, graduated.collection.last().collectedAt,
            "The new retiree carries its own collection timestamp"
        )
    }
}
