package com.cramagotchi.sync

import com.cramagotchi.engine.CramagotchiEngine
import com.cramagotchi.model.AppState
import com.cramagotchi.model.EvolutionStage
import com.cramagotchi.model.Exam
import com.cramagotchi.model.ExamKind
import com.cramagotchi.model.MonsterState
import com.cramagotchi.model.StudyTask
import com.cramagotchi.model.TaskWeight
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

/** The shared dice roll per event, and the reducer using it for a graduation. */
class EventRollTest {

    private val now = 1_700_000_000_000.0

    /** Ids that differ only in their last characters: the hardest case to spread. */
    private val ids = (0 until 1000).map {
        "3f2b8c1e-5d4a-4b6f-9e7a-" + it.toString(16).padStart(12, '0')
    }

    private fun almostGraduated() = AppState(
        tasks = arrayOf(
            StudyTask(id = "task-1", title = "Capstone", weight = TaskWeight.MEAL, createdAt = now)
        ),
        monster = MonsterState(xp = 295, stage = EvolutionStage.SCHOLAR, lastFedAt = now, hue = 180),
        exams = listOf(Exam(id = "exam-1", subjectTag = "Essay", dateIso = "2099-06-01", kind = ExamKind.DEADLINE))
    )

    @Test
    fun testSameIdAlwaysGivesTheSameRoll() {
        for (id in ids) assertEquals(EventRoll.rollFor(id), EventRoll.rollFor(id))
        // Pinned: another value here means old and new app versions disagree.
        assertEquals(0.01548242149874568, EventRoll.rollFor("3f2b8c1e-5d4a-4b6f-9e7a-1c0d2e3f4a5b"))
    }

    @Test
    fun testRollStaysInRange() {
        for (id in ids + "") assertTrue(EventRoll.rollFor(id) in 0.0..<1.0, "out of range for '$id'")
    }

    @Test
    fun testSimilarIdsSpreadOverTheWholeRange() {
        val perTenth = ids.groupingBy { (EventRoll.rollFor(it) * 10).toInt() }.eachCount()
        for (tenth in 0..9) {
            assertTrue((perTenth[tenth] ?: 0) in 50..150, "uneven spread: $perTenth")
        }
    }

    @Test
    fun testReducerGraduatesWithTheEventsRoll() {
        for (id in ids.take(20)) {
            val roll = EventRoll.rollFor(id)

            val completed = SyncReducer.apply(almostGraduated(), TaskCompleted(id, now, "task-1", 25, now))
            val expectedTask = CramagotchiEngine.completeTaskWithXp(almostGraduated(), "task-1", 25, now, roll)
            assertEquals(1, completed.collection.size)
            assertEquals(expectedTask.monster, completed.monster)
            assertEquals(expectedTask.collection, completed.collection)

            val finished = SyncReducer.apply(almostGraduated(), ExamDeleted(id, now, "exam-1", 25, now))
            val expectedExam = CramagotchiEngine.finishExamWithXp(almostGraduated(), "exam-1", 25, now, roll)
            assertEquals(1, finished.collection.size)
            assertEquals(expectedExam.monster, finished.monster)
            assertEquals(expectedExam.collection, finished.collection)
        }
    }
}
