package com.cramagotchi.server

import io.ktor.client.HttpClient
import io.ktor.client.request.get
import io.ktor.client.request.header
import io.ktor.client.request.post
import io.ktor.client.request.put
import io.ktor.client.request.setBody
import io.ktor.client.statement.HttpResponse
import io.ktor.client.statement.bodyAsText
import io.ktor.http.ContentType
import io.ktor.http.HttpStatusCode
import io.ktor.http.contentType
import io.ktor.server.testing.testApplication
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.long
import java.sql.DriverManager
import java.util.UUID
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

/**
 * Integration tests for the sync event log, sequencer and checkpoint store
 * (phase 3, docs/PHASE3-ACCOUNTS-SYNC.md, plan items 8-10).
 *
 * Contract:
 *  - `POST /sync/events` (Bearer session token): a JSON array of envelopes
 *    {eventId, type, payload (opaque object), clientTs}. Reply 200 with the
 *    acks [{eventId, seq}] in submission order; seq starts at 1 per user and
 *    is max+1. A repeated eventId (per user) is a no-op acked with the
 *    ORIGINAL seq — no second row.
 *  - `GET /sync/events?since=<seq>`: {events: [{seq, event}, ...]} ascending,
 *    all rows with seq > since; `checkpoint: {seq, stateJson} | null` is
 *    included when since == 0 or the checkpoint is newer than since.
 *  - `PUT /sync/checkpoint` {seq, stateJson} → 204; exactly one row per user,
 *    the newest overwrite wins.
 *  - Every endpoint requires a live (non-revoked) Bearer session token: 401
 *    otherwise. A token of another user only ever sees that user's own log.
 *  - Payloads are opaque: the server never inspects their contents, only
 *    that they are JSON objects.
 */
class SyncApiTest {

    private val json = Json { encodeDefaults = true; ignoreUnknownKeys = true }

    private companion object {
        const val PASSWORD = "correct horse battery"
    }

    /** Fresh in-memory DB per test app: no cross-test bleed. Same pattern as AuthApiTest. */
    private fun withApp(block: suspend (jdbcUrl: String, client: HttpClient) -> Unit): Unit {
        val jdbcUrl = "jdbc:h2:mem:${UUID.randomUUID()};MODE=PostgreSQL;DB_CLOSE_DELAY=-1"
        testApplication {
            application {
                module(jdbcUrl)
            }
            block(jdbcUrl, createClient { })
        }
    }

    // ── auth helpers (mirror AuthApiTest) ─────────────────────

    private suspend fun register(
        client: HttpClient,
        username: String = "alice",
        password: String = PASSWORD
    ): HttpResponse = client.post("/auth/register") {
        contentType(ContentType.Application.Json)
        setBody("""{"username":"$username","password":"$password"}""")
    }

    /** Register and assert success; returns (token, userId). */
    private suspend fun registerOk(client: HttpClient, username: String = "alice"): Pair<String, String> {
        val response = register(client, username)
        assertEquals(HttpStatusCode.Created, response.status)
        return parseAuth(response)
    }

    private suspend fun login(client: HttpClient, username: String = "alice"): Pair<String, String> {
        val response = client.post("/auth/login") {
            contentType(ContentType.Application.Json)
            setBody("""{"username":"$username","password":"$PASSWORD"}""")
        }
        assertEquals(HttpStatusCode.OK, response.status)
        return parseAuth(response)
    }

    private suspend fun parseAuth(response: HttpResponse): Pair<String, String> {
        val body: JsonObject = json.parseToJsonElement(response.bodyAsText()).jsonObject
        return body["token"]!!.jsonPrimitive.content to body["userId"]!!.jsonPrimitive.content
    }

    private suspend fun logout(client: HttpClient, token: String): HttpResponse =
        client.post("/auth/logout") { header("Authorization", "Bearer $token") }

    // ── fixture helpers ───────────────────────────────────────

    private fun envelope(
        eventId: String = UUID.randomUUID().toString(),
        type: String = "TaskCompleted",
        taskId: String = "t1",
        clientTs: Long = 1_700_000_000_000L
    ): String =
        """{"eventId":"$eventId","type":"$type",""" +
            """"payload":{"eventId":"$eventId","clientTs":$clientTs,"taskId":"$taskId","awardedXp":25,"completedAt":$clientTs.0},""" +
            """"clientTs":$clientTs}"""

    /** POST a batch of envelopes; the body is a JSON array. */
    private suspend fun postEvents(client: HttpClient, token: String?, vararg envelopes: String): HttpResponse =
        client.post("/sync/events") {
            token?.let { header("Authorization", "Bearer $it") }
            contentType(ContentType.Application.Json)
            setBody("[" + envelopes.joinToString(",") + "]")
        }

    /** Parse the ack array [{eventId, seq}] from a POST /sync/events response. */
    private suspend fun acksOf(response: HttpResponse): List<Pair<String, Long>> {
        assertEquals(HttpStatusCode.OK, response.status, "POST /sync/events must ack with 200: ${response.bodyAsText()}")
        return json.parseToJsonElement(response.bodyAsText()).jsonArray.map {
            val obj = it.jsonObject
            obj["eventId"]!!.jsonPrimitive.content to obj["seq"]!!.jsonPrimitive.long
        }
    }

    private suspend fun getEvents(client: HttpClient, token: String?, since: Long? = null): HttpResponse =
        client.get("/sync/events" + (since?.let { "?since=$it" } ?: "")) {
            token?.let { header("Authorization", "Bearer $it") }
        }

    /** The checkpoint of a GET /sync/events response; null when absent (or JSON null). */
    private fun checkpointOf(body: String): JsonObject? =
        json.parseToJsonElement(body).jsonObject["checkpoint"] as? JsonObject

    /** The seq values of a GET /sync/events response, in wire order. */
    private fun seqsOf(body: String): List<Long> =
        json.parseToJsonElement(body).jsonObject["events"]!!.jsonArray.map {
            it.jsonObject["seq"]!!.jsonPrimitive.long
        }

    private fun countRows(jdbcUrl: String, sql: String): Int = DriverManager.getConnection(jdbcUrl).use { conn ->
        conn.createStatement().use { st ->
            st.executeQuery(sql).use { rs ->
                rs.next()
                rs.getInt(1)
            }
        }
    }

    // ── plan item 8: sequencer + idempotent append ────────────

    @Test
    fun testPostEventsAssignsPerUserSequentialSeqsStartingAtOne() = withApp { _, client ->
        val (token, _) = registerOk(client, "alice")
        val e1 = UUID.randomUUID().toString()
        val e2 = UUID.randomUUID().toString()
        val e3 = UUID.randomUUID().toString()

        val acks = acksOf(postEvents(client, token, envelope(e1), envelope(e2), envelope(e3)))
        assertEquals(
            listOf(e1 to 1L, e2 to 2L, e3 to 3L),
            acks,
            "seqs start at 1 and are handed out in submission order"
        )

        // The counter continues across batches.
        val next = acksOf(postEvents(client, token, envelope()))[0]
        assertEquals(4L, next.second, "next batch continues the per-user sequence")

        // Other users sequence independently from 1.
        val (bobToken, _) = registerOk(client, "bob")
        val bobAck = acksOf(postEvents(client, bobToken, envelope()))[0]
        assertEquals(1L, bobAck.second, "each user's sequence is independent")
    }

    @Test
    fun testRepeatedEventIdReturnsOriginalSeqAndStoresSingleRow() = withApp { jdbcUrl, client ->
        val (token, _) = registerOk(client, "alice")
        val eventId = UUID.randomUUID().toString()
        val env = envelope(eventId)

        // First delivery assigns seq 1.
        assertEquals(1L, acksOf(postEvents(client, token, env))[0].second)
        // Redelivery of the SAME eventId: no-op acked with the ORIGINAL seq.
        assertEquals(1L, acksOf(postEvents(client, token, env))[0].second)
        // …also inside a larger batch, next to a genuinely new event.
        val newEvent = envelope()
        val batchAcks = acksOf(postEvents(client, token, env, newEvent))
        assertEquals(1L, batchAcks[0].second, "duplicate in a batch keeps the original seq")
        assertEquals(2L, batchAcks[1].second, "the new event gets max+1")

        assertEquals(2, countRows(jdbcUrl, "SELECT COUNT(*) FROM sync_events"), "no second row for the redelivery")
    }

    @Test
    fun testStoredEventKeepsTypeAndOpaquePayloadVerbatim() = withApp { jdbcUrl, client ->
        val (token, _) = registerOk(client, "alice")
        val eventId = UUID.randomUUID().toString()
        acksOf(postEvents(client, token, envelope(eventId, type = "TaskCompleted", taskId = "t-sql")))

        DriverManager.getConnection(jdbcUrl).use { conn ->
            conn.createStatement().use { st ->
                st.executeQuery("SELECT type, payload_json FROM sync_events").use { rs ->
                    assertTrue(rs.next(), "event row must exist")
                    assertEquals("TaskCompleted", rs.getString("type"))
                    val payload = rs.getString("payload_json")
                    assertTrue(payload.contains("\"t-sql\""), "payload must be stored verbatim, was: $payload")
                    assertTrue(payload.contains("\"awardedXp\":25"), "payload must be stored verbatim, was: $payload")
                }
            }
        }
    }

    @Test
    fun testMalformedEnvelopesAreBadRequestButArbitraryPayloadsAreAccepted() = withApp { _, client ->
        val (token, _) = registerOk(client, "alice")
        val uuid = UUID.randomUUID().toString()

        suspend fun post(body: String): HttpResponse = client.post("/sync/events") {
            header("Authorization", "Bearer $token")
            contentType(ContentType.Application.Json)
            setBody(body)
        }

        // Payload must be a JSON object (the server inspects nothing else).
        assertEquals(HttpStatusCode.BadRequest, post("""[{"eventId":"$uuid","type":"T","payload":"nope","clientTs":1}]""").status)
        // eventId must be a UUID.
        assertEquals(HttpStatusCode.BadRequest, post("""[{"eventId":"not-a-uuid","type":"T","payload":{},"clientTs":1}]""").status)
        // type and clientTs are required.
        assertEquals(HttpStatusCode.BadRequest, post("""[{"eventId":"$uuid","payload":{},"clientTs":1}]""").status)
        assertEquals(HttpStatusCode.BadRequest, post("""[{"eventId":"$uuid","type":"T","payload":{}}]""").status)
        // Body must be an array.
        assertEquals(HttpStatusCode.BadRequest, post("""{"eventId":"$uuid"}""").status)

        // An empty batch is a valid no-op.
        val empty = postEvents(client, token)
        assertEquals(HttpStatusCode.OK, empty.status)
        assertEquals("[]", empty.bodyAsText())

        // Any payload contents are fine — the server runs no game logic.
        val opaque = post("""[{"eventId":"$uuid","type":"AnythingGoes","payload":{"foo":[1,2,{"x":null}],"n":-3.5},"clientTs":42}]""")
        assertEquals(HttpStatusCode.OK, opaque.status)
    }

    // ── plan item 9: catch-up slices + user isolation ─────────

    @Test
    fun testCatchUpReturnsAscendingSlicesSinceAnySeq() = withApp { _, client ->
        val (tokenA, _) = registerOk(client, "alice")
        postEvents(client, tokenA, envelope(), envelope(), envelope()) // seqs 1..3

        // A second device = a second session token for the same user.
        val (deviceB, _) = login(client, "alice")

        val all = getEvents(client, deviceB, 0).bodyAsText()
        assertEquals(listOf(1L, 2L, 3L), seqsOf(all), "since=0 returns the whole log in ascending order")
        val first = json.parseToJsonElement(all).jsonObject["events"]!!.jsonArray[0].jsonObject
        assertEquals("TaskCompleted", first["event"]!!.jsonObject["type"]!!.jsonPrimitive.content)
        assertTrue(first["event"]!!.jsonObject.containsKey("payload"), "event carries the full envelope")
        assertTrue(first["event"]!!.jsonObject.containsKey("eventId"), "event carries the full envelope")
        assertTrue(first["event"]!!.jsonObject.containsKey("clientTs"), "event carries the full envelope")

        assertEquals(listOf(2L, 3L), seqsOf(getEvents(client, deviceB, 1).bodyAsText()), "since=<seq of first>")
        assertEquals(listOf(3L), seqsOf(getEvents(client, deviceB, 2).bodyAsText()))
        assertEquals(emptyList(), seqsOf(getEvents(client, deviceB, 3).bodyAsText()), "fully caught up")
    }

    @Test
    fun testEventsAreIsolatedPerUser() = withApp { _, client ->
        val (aliceToken, _) = registerOk(client, "alice")
        postEvents(client, aliceToken, envelope(), envelope(), envelope())

        val (bobToken, _) = registerOk(client, "bob")
        postEvents(client, bobToken, envelope())

        // Neither user sees the other's events.
        assertEquals(listOf(1L, 2L, 3L), seqsOf(getEvents(client, aliceToken, 0).bodyAsText()))
        assertEquals(listOf(1L), seqsOf(getEvents(client, bobToken, 0).bodyAsText()))
    }

    // ── plan item 9 (auth): 401 for missing/garbage/revoked ───

    @Test
    fun testSyncEndpointsRequireLiveBearerSession() = withApp { _, client ->
        val (token, _) = registerOk(client, "alice")
        assertEquals(HttpStatusCode.NoContent, logout(client, token).status)

        fun assertUnauthorized(tag: String, response: HttpResponse) =
            assertEquals(HttpStatusCode.Unauthorized, response.status, tag)

        for (badToken in listOf<String?>(null, "garbage-token", token)) { // token == revoked
            val tag = "token=${badToken?.take(8) ?: "<none>"}"

            assertUnauthorized("$tag: POST events", postEvents(client, badToken, envelope()))
            assertUnauthorized("$tag: GET events", getEvents(client, badToken, 0))
            assertUnauthorized("$tag: PUT checkpoint", client.put("/sync/checkpoint") {
                badToken?.let { header("Authorization", "Bearer $it") }
                contentType(ContentType.Application.Json)
                setBody("""{"seq":1,"stateJson":{}}""")
            })
        }

        // Non-Bearer Authorization is not a session token either.
        val basic = client.post("/sync/events") {
            header("Authorization", "Basic whatever")
            contentType(ContentType.Application.Json)
            setBody("[]")
        }
        assertEquals(HttpStatusCode.Unauthorized, basic.status)
    }

    @Test
    fun testAnotherUsersTokenNeverSeesAliceEvents() = withApp { _, client ->
        val (aliceToken, _) = registerOk(client, "alice")
        postEvents(client, aliceToken, envelope(), envelope())

        val (bobToken, _) = registerOk(client, "bob")
        // Bob's token reads only Bob's own (empty) log — never Alice's.
        val bobView = getEvents(client, bobToken, 0).bodyAsText()
        assertEquals(emptyList(), seqsOf(bobView))
        assertTrue(!bobView.contains("TaskCompleted"), "bob's view must not contain alice's events: $bobView")
    }

    // ── plan item 10: checkpoints ─────────────────────────────

    @Test
    fun testCheckpointPutThenFreshDeviceCatchUp() = withApp { jdbcUrl, client ->
        val (token, _) = registerOk(client, "alice")
        postEvents(client, token, envelope(), envelope(), envelope()) // seqs 1..3

        val put = client.put("/sync/checkpoint") {
            header("Authorization", "Bearer $token")
            contentType(ContentType.Application.Json)
            setBody("""{"seq":2,"stateJson":{"level":7,"xp":120}}""")
        }
        assertEquals(HttpStatusCode.NoContent, put.status)

        // A fresh device (new session token) boots with since=0 and gets the
        // checkpoint plus the events.
        val (freshToken, _) = login(client, "alice")
        val fresh = json.parseToJsonElement(getEvents(client, freshToken, 0).bodyAsText()).jsonObject
        val checkpoint = fresh["checkpoint"]!!.jsonObject
        assertEquals(2L, checkpoint["seq"]!!.jsonPrimitive.long)
        assertEquals(7L, checkpoint["stateJson"]!!.jsonObject["level"]!!.jsonPrimitive.long)
        assertEquals(120L, checkpoint["stateJson"]!!.jsonObject["xp"]!!.jsonPrimitive.long)
        assertEquals(listOf(1L, 2L, 3L), seqsOf(getEvents(client, freshToken, 0).bodyAsText()))

        // Checkpoint is included when it is NEWER than since; not when since
        // has caught up past it.
        assertEquals(2L, checkpointOf(getEvents(client, freshToken, 1).bodyAsText())!!["seq"]!!.jsonPrimitive.long)
        assertTrue(checkpointOf(getEvents(client, freshToken, 2).bodyAsText()) == null, "checkpoint at seq 2 is not newer than since=2")
        assertTrue(checkpointOf(getEvents(client, freshToken, 3).bodyAsText()) == null)
    }

    @Test
    fun testNewerCheckpointReplacesTheOnlyRow() = withApp { jdbcUrl, client ->
        val (token, _) = registerOk(client, "alice")
        postEvents(client, token, envelope(), envelope(), envelope())

        assertEquals(HttpStatusCode.NoContent, client.put("/sync/checkpoint") {
            header("Authorization", "Bearer $token")
            contentType(ContentType.Application.Json)
            setBody("""{"seq":1,"stateJson":{"level":1}}""")
        }.status)
        assertEquals(HttpStatusCode.NoContent, client.put("/sync/checkpoint") {
            header("Authorization", "Bearer $token")
            contentType(ContentType.Application.Json)
            setBody("""{"seq":3,"stateJson":{"level":9}}""")
        }.status)

        assertEquals(1, countRows(jdbcUrl, "SELECT COUNT(*) FROM sync_checkpoints"), "exactly one checkpoint row per user")
        val view = json.parseToJsonElement(getEvents(client, token, 0).bodyAsText()).jsonObject
        val checkpoint = view["checkpoint"]!!.jsonObject
        assertEquals(3L, checkpoint["seq"]!!.jsonPrimitive.long, "the newest checkpoint wins")
        assertEquals(9L, checkpoint["stateJson"]!!.jsonObject["level"]!!.jsonPrimitive.long)

        // Checkpoints are per-user: bob has none.
        val (bobToken, _) = registerOk(client, "bob")
        assertTrue(checkpointOf(getEvents(client, bobToken, 0).bodyAsText()) == null)
    }

    @Test
    fun testMalformedCheckpointBodyIsBadRequest() = withApp { _, client ->
        val (token, _) = registerOk(client, "alice")
        suspend fun put(body: String): HttpResponse = client.put("/sync/checkpoint") {
            header("Authorization", "Bearer $token")
            contentType(ContentType.Application.Json)
            setBody(body)
        }
        assertEquals(HttpStatusCode.BadRequest, put("""{"seq":1}""").status, "stateJson required")
        assertEquals(HttpStatusCode.BadRequest, put("""{"stateJson":{}}""").status, "seq required")
        assertEquals(HttpStatusCode.BadRequest, put("""{"seq":1,"stateJson":"not-an-object"}""").status)
        assertEquals(HttpStatusCode.BadRequest, put("not json").status)
    }
}
