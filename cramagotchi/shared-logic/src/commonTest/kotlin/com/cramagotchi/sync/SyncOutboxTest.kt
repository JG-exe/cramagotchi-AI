package com.cramagotchi.sync

import com.cramagotchi.model.Exam
import com.cramagotchi.model.ExamKind
import com.cramagotchi.model.StudyTask
import com.cramagotchi.model.TaskWeight
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

/**
 * TDD suite for the sync outbox persistence codec (phase 3,
 * docs/PHASE3-ACCOUNTS-SYNC.md).
 *
 * Contract under review — SyncOutboxCodec:
 *  - serialize/deserialize roundtrip restores the full outbox queue
 *    verbatim (order, content, seq fields) so locally produced events
 *    survive a browser restart.
 *  - Malformed JSON input deserialises to an empty queue, never throws.
 *  - Envelopes wrapping different SyncEvent variants keep their
 *    polymorphic payload through the roundtrip.
 */
class SyncOutboxTest {

    private val baseTime = 1_700_000_000_000.0

    // ── deterministic fixtures ───────────────────────────────

    private fun task(id: String, title: String, weight: TaskWeight = TaskWeight.SNACK): StudyTask =
        StudyTask(
            id = id,
            title = title,
            subjectTag = "maths",
            weight = weight,
            completed = false,
            createdAt = baseTime + id.hashCode().toDouble(),
            completedAt = null,
            estimatedMinutes = 25.0,
            awardedXp = null
        )

    private fun exam(id: String, dateIso: String): Exam =
        Exam(id = id, subjectTag = "physics", dateIso = dateIso, timeIso = "09:30", kind = ExamKind.EXAM)

    private fun pendingEntry(eventId: String, event: SyncEvent): OutboxEntry =
        OutboxEntry(seq = null, envelope = SyncEnvelope(seq = null, event = event))

    private fun ackedEntry(eventId: String, seq: Long, event: SyncEvent): OutboxEntry =
        OutboxEntry(seq = seq, envelope = SyncEnvelope(seq = seq, event = event))

    // ── restart-survival contract ────────────────────────────

    @Test
    fun testOutboxQueueDrainsAndSurvivesRestart() {
        val queue = listOf(
            // Acked prefix: server-assigned sequence on entry and envelope.
            ackedEntry("evt-1", 1L, TaskAdded("evt-1", baseTime, task("task-1", "Read chapter 1"))),
            ackedEntry("evt-2", 2L, TaskCompleted("evt-2", baseTime + 1_000.0, "task-1", 25, baseTime + 1_000.0)),
            // Pending tail: not yet acked, no sequence anywhere.
            pendingEntry("evt-3", TaskEdited("evt-3", baseTime + 2_000.0, task("task-2", "Read chapter 2", TaskWeight.MEAL))),
            pendingEntry("evt-4", MonsterRenamed("evt-4", baseTime + 3_000.0, "Sir Munchalot")),
            pendingEntry("evt-5", ExamDeleted("evt-5", baseTime + 4_000.0, "exam-9"))
        )

        val restored = SyncOutboxCodec.deserialize(SyncOutboxCodec.serialize(queue))

        assertEquals(queue.size, restored.size, "queue size must survive the roundtrip")
        for (i in queue.indices) {
            assertEquals(queue[i].seq, restored[i].seq, "entry[$i].seq must roundtrip verbatim")
            assertEquals(queue[i].envelope.seq, restored[i].envelope.seq, "envelope[$i].seq must roundtrip verbatim")
            assertEquals(queue[i].envelope.event, restored[i].envelope.event, "envelope[$i].event must roundtrip verbatim")
        }
        assertEquals(queue, restored, "full outbox must survive the serialize/deserialize restart roundtrip")

        // Order is preserved: acked prefix first, pending tail after.
        assertEquals(1L, restored[0].seq)
        assertEquals(2L, restored[1].seq)
        assertEquals(null, restored[2].seq)
        assertEquals(null, restored[3].seq)
        assertEquals(null, restored[4].seq)
    }

    // ── malformed input ──────────────────────────────────────

    @Test
    fun testMalformedJsonDeserialisesToEmptyQueue() {
        val malformedInputs = listOf(
            "",                             // empty string
            "not json",                     // not JSON at all
            "[]",                           // valid but empty queue
            "[1, 2, 3]",                    // array of non-entries
            "[{\"seq\": 1}]",               // entries missing the envelope
            "[{\"envelope\": {\"event\": {\"type\": \"TaskAdded\"}}}]" // truncated entry
        )

        for (input in malformedInputs) {
            val restored = SyncOutboxCodec.deserialize(input)
            assertTrue(restored.isEmpty(), "malformed input \"$input\" must yield an empty queue, got $restored")
        }
    }

    // ── larger queue ─────────────────────────────────────────

    @Test
    fun testFiftyEntryQueueRoundTripsVerbatim() {
        val queue = (0 until 50).map { i ->
            val eventId = "evt-bulk-$i"
            val event: SyncEvent = when (i % 3) {
                0 -> TaskAdded(eventId, baseTime + i * 1_000.0, task("task-$i", "Task $i"))
                1 -> ExamEdited(eventId, baseTime + i * 1_000.0, exam("exam-$i", "2030-01-${((i % 28) + 1).toString().padStart(2, '0')}"))
                else -> TaskCompleted(eventId, baseTime + i * 1_000.0, "task-$i", 10, baseTime + i * 1_000.0 + 500.0)
            }
            // Alternate acked and pending entries.
            if (i % 2 == 0) ackedEntry(eventId, i.toLong() + 1, event) else pendingEntry(eventId, event)
        }

        val restored = SyncOutboxCodec.deserialize(SyncOutboxCodec.serialize(queue))

        assertEquals(50, restored.size)
        assertEquals(queue, restored, "a 50-entry queue must roundtrip verbatim, order preserved")
        // Spot-check that the order was not shuffled internally.
        assertEquals(1L, restored.first().seq)
        assertEquals(null, restored.last().seq)
    }

    // ── polymorphic payload contract ─────────────────────────

    @Test
    fun testDifferentEventVariantsKeepTheirPayload() {
        val queue = listOf(
            pendingEntry(
                "evt-ta",
                TaskAdded("evt-ta", baseTime, task("task-a", "Algebra homework", TaskWeight.MEAL))
            ),
            ackedEntry(
                "evt-ee", 7L,
                ExamEdited("evt-ee", baseTime + 1_000.0, exam("exam-a", "2030-06-15"))
            ),
            pendingEntry(
                "evt-mr",
                MonsterRenamed("evt-mr", baseTime + 2_000.0, "Gnaw-Zilla")
            )
        )

        val restored = SyncOutboxCodec.deserialize(SyncOutboxCodec.serialize(queue))

        assertEquals(3, restored.size)

        val taskAdded = restored[0].envelope.event as TaskAdded
        assertEquals("evt-ta", taskAdded.eventId)
        assertEquals(baseTime, taskAdded.clientTs)
        assertEquals(task("task-a", "Algebra homework", TaskWeight.MEAL), taskAdded.task)
        assertEquals(TaskWeight.MEAL, taskAdded.task.weight)

        val examEdited = restored[1].envelope.event as ExamEdited
        assertEquals("evt-ee", examEdited.eventId)
        assertEquals(7L, restored[1].seq)
        assertEquals(7L, restored[1].envelope.seq)
        assertEquals(exam("exam-a", "2030-06-15"), examEdited.exam)
        assertEquals(ExamKind.EXAM, examEdited.exam.kind)

        val monsterRenamed = restored[2].envelope.event as MonsterRenamed
        assertEquals("evt-mr", monsterRenamed.eventId)
        assertEquals("Gnaw-Zilla", monsterRenamed.name)
        assertEquals(baseTime + 2_000.0, monsterRenamed.clientTs)
    }
}
