package com.cramagotchi.sync

import com.cramagotchi.model.AppState
import com.cramagotchi.model.Exam
import com.cramagotchi.model.ExamKind
import com.cramagotchi.model.MonsterState
import com.cramagotchi.model.StudyTask
import com.cramagotchi.model.TaskWeight
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

/**
 * Wire-format contract for the sync event model (docs/PHASE3-ACCOUNTS-SYNC.md):
 * every [SyncEvent] variant, [SyncEnvelope] and [SyncAck] must survive a
 * polymorphic kotlinx.serialization JSON roundtrip with their type
 * discriminator intact, legacy [AppState] JSON without `schemaVersion` must
 * default to 1, and [TaskCompleted] must carry `awardedXp`/`completedAt`
 * through the wire so every device awards identical XP.
 *
 * Json configuration used: `Json { encodeDefaults = true }` — the same
 * configuration the existing network/snapshot tests use, so defaults (e.g.
 * `schemaVersion`, `Exam.kind`) are always present on the wire. The
 * polymorphic discriminator is the default `"type"` key with kotlinx's
 * fully-qualified serial name (`"com.cramagotchi.sync.TaskAdded"`).
 */
class SyncEventModelTest {

    private val json = Json { encodeDefaults = true }

    // Deterministic timestamps — never Date.now().
    private val t1 = 1_700_000_000_000.0
    private val t2 = 1_700_000_060_000.0

    private fun sampleTask(
        id: String = "task-1",
        title: String = "Read chapter 4",
        completed: Boolean = false,
        completedAt: Double? = null,
        awardedXp: Int? = null
    ) = StudyTask(
        id = id,
        title = title,
        subjectTag = "MATH",
        weight = TaskWeight.MEAL,
        completed = completed,
        createdAt = t1,
        completedAt = completedAt,
        estimatedMinutes = 45.0,
        awardedXp = awardedXp
    )

    private fun sampleExam(id: String = "exam-1", kind: ExamKind = ExamKind.EXAM) = Exam(
        id = id,
        subjectTag = "PHYS",
        dateIso = "2024-06-15",
        timeIso = "09:30",
        kind = kind
    )

    /** Roundtrip helper: encode polymorphically, decode back, assert equality. */
    private inline fun <reified E : SyncEvent> roundtrip(event: E): SyncEvent {
        val wire = json.encodeToString<SyncEvent>(event)
        return json.decodeFromString<SyncEvent>(wire)
    }

    /** The polymorphic `"type"` discriminator value of an encoded event. */
    private fun discriminatorOf(wire: String): String =
        json.parseToJsonElement(wire).jsonObject["type"]!!.jsonPrimitive.content

    // ------------------------------------------------------------------
    // 1. Polymorphic JSON roundtrip for EVERY SyncEvent variant
    // ------------------------------------------------------------------

    @Test
    fun taskAddedRoundTripsThroughPolymorphicJson() {
        val event = TaskAdded(eventId = "evt-a1", clientTs = t1, task = sampleTask())
        val wire = json.encodeToString<SyncEvent>(event)
        assertEquals(
            "com.cramagotchi.sync.TaskAdded",
            discriminatorOf(wire),
            "wire JSON must carry the TaskAdded discriminator: $wire"
        )
        assertEquals(event, roundtrip(event))
    }

    @Test
    fun taskCompletedRoundTripsThroughPolymorphicJson() {
        val event = TaskCompleted(
            eventId = "evt-a2",
            clientTs = t2,
            taskId = "task-1",
            awardedXp = 25,
            completedAt = t2
        )
        val wire = json.encodeToString<SyncEvent>(event)
        assertEquals(
            "com.cramagotchi.sync.TaskCompleted",
            discriminatorOf(wire),
            "wire JSON must carry the TaskCompleted discriminator: $wire"
        )
        assertEquals(event, roundtrip(event))
    }

    @Test
    fun taskEditedRoundTripsThroughPolymorphicJson() {
        val event = TaskEdited(
            eventId = "evt-a3",
            clientTs = t2,
            task = sampleTask(title = "Read chapter 4 (revised)", completed = true, completedAt = t2, awardedXp = 25)
        )
        val wire = json.encodeToString<SyncEvent>(event)
        assertEquals(
            "com.cramagotchi.sync.TaskEdited",
            discriminatorOf(wire),
            "wire JSON must carry the TaskEdited discriminator: $wire"
        )
        assertEquals(event, roundtrip(event))
    }

    @Test
    fun taskDeletedRoundTripsThroughPolymorphicJson() {
        val event = TaskDeleted(eventId = "evt-a4", clientTs = t2, taskId = "task-1")
        val wire = json.encodeToString<SyncEvent>(event)
        assertEquals(
            "com.cramagotchi.sync.TaskDeleted",
            discriminatorOf(wire),
            "wire JSON must carry the TaskDeleted discriminator: $wire"
        )
        assertEquals(event, roundtrip(event))
    }

    @Test
    fun examAddedRoundTripsThroughPolymorphicJson() {
        val event = ExamAdded(eventId = "evt-a5", clientTs = t1, exam = sampleExam())
        val wire = json.encodeToString<SyncEvent>(event)
        assertEquals(
            "com.cramagotchi.sync.ExamAdded",
            discriminatorOf(wire),
            "wire JSON must carry the ExamAdded discriminator: $wire"
        )
        assertEquals(event, roundtrip(event))
    }

    @Test
    fun examEditedRoundTripsThroughPolymorphicJson() {
        val event = ExamEdited(eventId = "evt-a6", clientTs = t2, exam = sampleExam(kind = ExamKind.DEADLINE))
        val wire = json.encodeToString<SyncEvent>(event)
        assertEquals(
            "com.cramagotchi.sync.ExamEdited",
            discriminatorOf(wire),
            "wire JSON must carry the ExamEdited discriminator: $wire"
        )
        assertEquals(event, roundtrip(event))
    }

    @Test
    fun examDeletedRoundTripsThroughPolymorphicJson() {
        val event = ExamDeleted(eventId = "evt-a7", clientTs = t2, examId = "exam-1")
        val wire = json.encodeToString<SyncEvent>(event)
        assertEquals(
            "com.cramagotchi.sync.ExamDeleted",
            discriminatorOf(wire),
            "wire JSON must carry the ExamDeleted discriminator: $wire"
        )
        assertEquals(event, roundtrip(event))
    }

    @Test
    fun monsterRenamedRoundTripsThroughPolymorphicJson() {
        val event = MonsterRenamed(eventId = "evt-a8", clientTs = t2, name = "Chomper")
        val wire = json.encodeToString<SyncEvent>(event)
        assertEquals(
            "com.cramagotchi.sync.MonsterRenamed",
            discriminatorOf(wire),
            "wire JSON must carry the MonsterRenamed discriminator: $wire"
        )
        assertEquals(event, roundtrip(event))
    }

    // ------------------------------------------------------------------
    // 2. SyncEnvelope and SyncAck roundtrips
    // ------------------------------------------------------------------

    @Test
    fun envelopeRoundTripsWithNullSeq() {
        val envelope = SyncEnvelope(
            seq = null,
            event = TaskAdded(eventId = "evt-env1", clientTs = t1, task = sampleTask())
        )
        val wire = json.encodeToString(SyncEnvelope.serializer(), envelope)
        assertTrue(
            json.parseToJsonElement(wire).jsonObject.containsKey("seq") &&
                json.parseToJsonElement(wire).jsonObject["seq"].toString() == "null",
            "explicit null seq must survive encoding: $wire"
        )
        assertEquals(envelope, json.decodeFromString(SyncEnvelope.serializer(), wire))
    }

    @Test
    fun envelopeRoundTripsWithNonNullSeq() {
        val envelope = SyncEnvelope(
            seq = 9_007_199_254_740_993L, // 2^53 + 1 — beyond JS safe-integer range
            event = MonsterRenamed(eventId = "evt-env2", clientTs = t2, name = "Nibbles")
        )
        val wire = json.encodeToString(SyncEnvelope.serializer(), envelope)
        assertEquals(
            "com.cramagotchi.sync.MonsterRenamed",
            discriminatorOf(json.parseToJsonElement(wire).jsonObject["event"]!!.toString()),
            "envelope JSON must keep the nested event discriminator: $wire"
        )
        assertEquals(envelope, json.decodeFromString(SyncEnvelope.serializer(), wire))
    }

    @Test
    fun syncAckRoundTripsThroughJson() {
        val ack = SyncAck(eventId = "evt-ack1", seq = 42L)
        val wire = json.encodeToString(SyncAck.serializer(), ack)
        assertEquals(ack, json.decodeFromString(SyncAck.serializer(), wire))
    }

    // ------------------------------------------------------------------
    // 3. schemaVersion defaults on legacy payloads
    // ------------------------------------------------------------------

    @Test
    fun legacyAppStateJsonWithoutSchemaVersionDefaultsToOne() {
        val legacyJson = """
            {
              "tasks": [],
              "monster": { "name": "Munch", "lastFedAt": 1700000000000 },
              "exams": [],
              "collection": []
            }
        """.trimIndent()
        val restored = json.decodeFromString(AppState.serializer(), legacyJson)
        assertEquals(1, restored.schemaVersion, "legacy payload without schemaVersion must default to 1")
    }

    @Test
    fun freshAppStateSerializesWithSchemaVersionOne() {
        val state = AppState(
            monster = MonsterState(lastFedAt = t1)
        )
        val wire = json.encodeToString(AppState.serializer(), state)
        assertTrue(
            "\"schemaVersion\":1" in wire,
            "fresh AppState must serialise with schemaVersion 1: $wire"
        )
        val restored = json.decodeFromString(AppState.serializer(), wire)
        // AppState holds an Array (reference equality), so compare fields individually.
        assertEquals(1, restored.schemaVersion)
        assertEquals(0, restored.tasks.size)
        assertEquals(state.monster, restored.monster)
    }

    // ------------------------------------------------------------------
    // 4. TaskCompleted carries awardedXp and completedAt through the wire
    // ------------------------------------------------------------------

    @Test
    fun taskCompletedCarriesAwardedXpAndCompletedAtThroughWire() {
        val event = TaskCompleted(
            eventId = "evt-xp1",
            clientTs = t2,
            taskId = "task-9",
            awardedXp = 30,
            completedAt = 1_699_999_999_999.0
        )
        val wire = json.encodeToString<SyncEvent>(event)
        val fields = json.parseToJsonElement(wire).jsonObject
        assertEquals("30", fields["awardedXp"]!!.jsonPrimitive.content, "awardedXp must be on the wire: $wire")
        assertTrue(
            fields.containsKey("completedAt"),
            "completedAt must be on the wire: $wire"
        )

        val decoded = roundtrip(event) as TaskCompleted
        assertEquals(30, decoded.awardedXp, "every device must award the exact XP carried by the event")
        assertEquals(1_699_999_999_999.0, decoded.completedAt, "completedAt drives the deterministic sleep window")
        assertEquals("task-9", decoded.taskId)
        assertEquals("evt-xp1", decoded.eventId)
        assertEquals(t2, decoded.clientTs)
    }
}
