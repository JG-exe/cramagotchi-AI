package com.cramagotchi.sync

import com.cramagotchi.engine.CramagotchiEngine
import com.cramagotchi.model.AppState
import com.cramagotchi.model.TaskWeight
import kotlinx.serialization.json.Json
import kotlin.test.Test
import kotlin.test.assertEquals

/**
 * TDD suite for the shareable collection snapshot (phase 2,
 * docs/PHASE2-BACKEND.md — "Share collections only").
 *
 * Contract:
 *  - `SnapshotBuilder.build` maps the active monster onto the public
 *    (stage, hue) descriptor and copies the retired-monster gallery as-is.
 *  - The snapshot carries NO game-progress data: no XP, no tasks, no exams.
 *  - The snapshot survives a JSON round-trip (it is the wire format).
 */
class SnapshotBuilderTest {

    private val baseTime = 1_700_000_000_000.0

    /** State whose active monster has just graduated (gallery grew by one). */
    private fun graduatedState(): AppState {
        val state = CramagotchiEngine.createInitialState("Munch", baseTime)
            .copy(monster = CramagotchiEngine.createInitialState("Munch", baseTime).monster.copy(xp = 295, hue = 180))
        val task = CramagotchiEngine.addTask(state, "Capstone", TaskWeight.MEAL, baseTime)
        return CramagotchiEngine.completeTask(task, "task-1", baseTime, null, 0.5, 0.7)
    }

    // ── field mapping ────────────────────────────────────────

    @Test
    fun testSnapshotMirrorsGalleryAndActiveMonster() {
        val state = graduatedState()
        val snapshot = SnapshotBuilder.build(state, "ABCD123", "Jo", baseTime + 5_000.0)

        assertEquals("ABCD123", snapshot.code)
        assertEquals("Jo", snapshot.displayName)
        // After graduation the active monster is a fresh egg with its new hue.
        assertEquals(state.monster.stage.name, snapshot.currentStage)
        assertEquals(state.monster.hue, snapshot.currentHue)
        assertEquals(state.collection, snapshot.collection)
        assertEquals(baseTime + 5_000.0, snapshot.updatedAt)
    }

    @Test
    fun testSnapshotBeforeAnyGraduationDescribesTheEgg() {
        val state = CramagotchiEngine.createInitialState("Munch", baseTime, seedHueRng = 0.5)
        val snapshot = SnapshotBuilder.build(state, "WXYZ789", "Sam", baseTime)

        assertEquals("EGG", snapshot.currentStage)
        assertEquals(state.monster.hue, snapshot.currentHue)
        assertEquals(emptyList(), snapshot.collection)
    }

    // ── privacy contract: no progress data leaks ─────────────

    @Test
    fun testSnapshotCarriesNoTasksAndNoXp() {
        val state = graduatedState()
        val snapshot = SnapshotBuilder.build(state, "ABCD123", "Jo", baseTime)

        // Structural privacy guard: the DTO simply has no such fields, so
        // assert the fields it does have and that the gallery is untouched.
        assertEquals(1, snapshot.collection.size)
        assertEquals("GRADUATED_BEAST", snapshot.collection[0].speciesId)
        // The active monster descriptor is stage + hue only — an EGG after a
        // graduation, never the retired creature's stage.
        assertEquals("EGG", snapshot.currentStage)
    }

    // ── wire format ──────────────────────────────────────────

    @Test
    fun testSnapshotRoundTripsThroughJson() {
        val state = graduatedState()
        val snapshot = SnapshotBuilder.build(state, "ABCD123", "Jo", baseTime)

        val json = Json { encodeDefaults = true }
        val restored = json.decodeFromString(
            PlayerSnapshot.serializer(),
            json.encodeToString(PlayerSnapshot.serializer(), snapshot)
        )
        assertEquals(snapshot, restored)
    }

    // ── legacy saves ─────────────────────────────────────────

    @Test
    fun testLegacyHuelessMonsterSnapshotsWithDefaultHue() {
        // Pre-hue saves carry monster.hue == null until reconciled; the
        // builder must never emit null over the wire — fall back to 0.
        val state = CramagotchiEngine.createInitialState("Munch", baseTime)
            .copy(monster = CramagotchiEngine.createInitialState("Munch", baseTime).monster.copy(hue = null))
        val snapshot = SnapshotBuilder.build(state, "ABCD123", "Jo", baseTime)

        assertEquals(0, snapshot.currentHue)
    }
}
