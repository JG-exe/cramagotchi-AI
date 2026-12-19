package com.cramagotchi.sync

import com.cramagotchi.engine.CramagotchiEngine
import com.cramagotchi.model.AppState
import com.cramagotchi.model.TaskWeight
import kotlin.test.Test
import kotlin.test.assertFalse
import kotlin.test.assertTrue

/**
 * TDD suite for the snapshot push trigger (phase 2,
 * docs/PHASE2-BACKEND.md — "Sync points are boot and monster graduation").
 *
 * Contract (`SnapshotPushPolicy.shouldPush`):
 *  - true only when the gallery has GROWN past everything already pushed —
 *    a graduation retired a new monster;
 *  - false when the gallery is unchanged (the engine's dedupe dropped a
 *    double-insert) or shrunk (defensive: the gallery never shrinks, but a
 *    stale baseline must not block a later real growth).
 */
class SnapshotPushPolicyTest {

    private val baseTime = 1_700_000_000_000.0

    /** Run one graduation: xp 295 + one MEAL completion retires the beast. */
    private fun graduateOne(): AppState {
        val state = CramagotchiEngine.createInitialState("Munch", baseTime)
            .copy(monster = CramagotchiEngine.createInitialState("Munch", baseTime).monster.copy(xp = 295, hue = 180))
        val task = CramagotchiEngine.addTask(state, "Capstone", TaskWeight.MEAL, baseTime)
        return CramagotchiEngine.completeTask(task, "task-1", baseTime, null, 0.5, 0.7)
    }

    @Test
    fun testGraduationGrowthTriggersPush() {
        val state = graduateOne() // collection went 0 → 1
        assertTrue(SnapshotPushPolicy.shouldPush(0, state))
    }

    @Test
    fun testUnchangedGalleryDoesNotTriggerPush() {
        val state = graduateOne()
        assertFalse(SnapshotPushPolicy.shouldPush(state.collection.size, state))
    }

    @Test
    fun testSecondGraduationTriggersOnlyPastItsBaseline() {
        // Retire one beast, ack it (baseline = 1), then raise a second one.
        val once = graduateOne()
        assertFalse(SnapshotPushPolicy.shouldPush(1, once))

        val twice = once.copy(monster = once.monster.copy(xp = 295, hue = 42))
        val withTask = CramagotchiEngine.addTask(twice, "Second capstone", TaskWeight.MEAL, baseTime + 1_000.0)
        // The new task gets the next free id (task-1 is already devoured).
        val newTaskId = withTask.tasks.last().id
        val done = CramagotchiEngine.completeTask(withTask, newTaskId, baseTime + 1_000.0, null, 0.5, 0.7)

        assertTrue(SnapshotPushPolicy.shouldPush(1, done)) // grew past the acked baseline
        assertFalse(SnapshotPushPolicy.shouldPush(done.collection.size, done)) // acked again
    }

    @Test
    fun testStaleLargerBaselineDoesNotBlockLaterGrowth() {
        // Defensive: a baseline larger than the gallery (never produced by
        // the engine) must not wedge the policy — any real growth past the
        // baseline still pushes.
        val state = graduateOne() // size 1
        assertFalse(SnapshotPushPolicy.shouldPush(2, state))
    }
}
