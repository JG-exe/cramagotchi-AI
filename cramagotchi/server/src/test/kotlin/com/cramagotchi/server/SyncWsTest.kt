package com.cramagotchi.server

import io.ktor.client.HttpClient
import io.ktor.client.plugins.websocket.WebSockets
import io.ktor.client.plugins.websocket.webSocket
import io.ktor.client.request.get
import io.ktor.client.request.header
import io.ktor.client.request.post
import io.ktor.client.request.setBody
import io.ktor.client.statement.HttpResponse
import io.ktor.client.statement.bodyAsText
import io.ktor.http.ContentType
import io.ktor.http.HttpStatusCode
import io.ktor.http.contentType
import io.ktor.server.testing.testApplication
import io.ktor.websocket.Frame
import io.ktor.websocket.WebSocketSession
import io.ktor.websocket.readText
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withTimeout
import kotlinx.coroutines.withTimeoutOrNull
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.long
import java.util.UUID
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue

/**
 * WebSocket tests for the sync broadcast hub (phase 3,
 * docs/PHASE3-ACCOUNTS-SYNC.md, plan item 11).
 *
 * Contract:
 *  - WS /sync/ws authenticates at CONNECT with the session token as a query
 *    parameter (`/sync/ws?token=<token>`). A connect without a token, with a
 *    garbage token or with a revoked token is rejected — the server closes
 *    the socket immediately with close code 1008 (policy violation).
 *  - Client→server messages are the same envelopes as POST /sync/events.
 *    Each is persisted through the same sequencer (same idempotency), acked
 *    to the SENDER as {eventId, seq}, and broadcast to every OTHER session of
 *    the same user as {seq, event}. Sessions of other users receive nothing.
 *  - The first frame of an accepted connect is {head: <highest seq>}, sent
 *    after the session joined the fan-out.
 *  - Events posted over WS are stored in the one event log and therefore show
 *    up in GET /sync/events catch-up.
 */
class SyncWsTest {

    private val json = Json { encodeDefaults = true; ignoreUnknownKeys = true }

    private companion object {
        const val PASSWORD = "correct horse battery"
    }

    private fun withApp(block: suspend (client: HttpClient) -> Unit): Unit {
        val jdbcUrl = freshDatabaseUrl()
        testApplication {
            application {
                module(jdbcUrl)
            }
            block(createClient { })
        }
    }

    // ── auth + fixture helpers (mirror SyncApiTest) ───────────

    private suspend fun registerOk(client: HttpClient, username: String = "alice"): String {
        val response = client.post("/auth/register") {
            contentType(ContentType.Application.Json)
            setBody("""{"username":"$username","password":"$PASSWORD"}""")
        }
        assertEquals(HttpStatusCode.Created, response.status)
        return json.parseToJsonElement(response.bodyAsText()).jsonObject["token"]!!.jsonPrimitive.content
    }

    private suspend fun login(client: HttpClient, username: String = "alice"): String {
        val response = client.post("/auth/login") {
            contentType(ContentType.Application.Json)
            setBody("""{"username":"$username","password":"$PASSWORD"}""")
        }
        assertEquals(HttpStatusCode.OK, response.status)
        return json.parseToJsonElement(response.bodyAsText()).jsonObject["token"]!!.jsonPrimitive.content
    }

    private suspend fun logout(client: HttpClient, token: String) {
        client.post("/auth/logout") { header("Authorization", "Bearer $token") }
    }

    private fun envelope(
        eventId: String = UUID.randomUUID().toString(),
        type: String = "TaskCompleted",
        clientTs: Long = 1_700_000_000_000L
    ): String =
        """{"eventId":"$eventId","type":"$type",""" +
            """"payload":{"eventId":"$eventId","clientTs":$clientTs,"taskId":"t1","awardedXp":25,"completedAt":$clientTs.0},""" +
            """"clientTs":$clientTs}"""

    /** A websocket client with the WebSockets plugin, connected (or rejected) on /sync/ws. */
    private suspend fun HttpClient.ws(token: String?, block: suspend io.ktor.client.plugins.websocket.DefaultClientWebSocketSession.() -> Unit) {
        webSocket(if (token == null) "/sync/ws" else "/sync/ws?token=$token") { block() }
    }

    private fun HttpClient.wsCapable(): HttpClient = config { install(WebSockets) }

    /** Parse a text frame as a JSON object. */
    private fun frameJson(frame: Frame): JsonObject =
        json.parseToJsonElement((frame as Frame.Text).readText()).jsonObject

    /** The next ack or broadcast, skipping the {head} greeting. */
    private suspend fun WebSocketSession.nextMessage(): JsonObject {
        while (true) frameJson(incoming.receive()).let { if (!it.containsKey("head")) return it }
    }

    // ── greeting ──────────────────────────────────────────────

    /** First frame: the log's highest seq, so a client can tell it fell behind. */
    @Test
    fun testConnectAnnouncesTheHeadOfTheLog() = withApp { client ->
        val token = registerOk(client, "alice")
        val ws = client.wsCapable()
        suspend fun greeting(): String? {
            var text: String? = null
            ws.ws(token) { text = withTimeoutOrNull(2_000) { (incoming.receive() as Frame.Text).readText() } }
            return text
        }

        assertEquals("""{"head":0}""", greeting())

        client.post("/sync/events") {
            header("Authorization", "Bearer $token")
            contentType(ContentType.Application.Json)
            setBody("[${envelope()},${envelope()}]")
        }
        assertEquals("""{"head":2}""", greeting())
    }

    // ── connect authentication ────────────────────────────────

    @Test
    fun testUnauthenticatedWsConnectIsRejected() = withApp { client ->
        val ws = client.wsCapable()

        // Register + revoke a live token so the revoked case is really exercised.
        val revoked = registerOk(client, "dave")
        logout(client, revoked)

        for (badToken in listOf<String?>(null, "garbage-token", revoked)) {
            var closeCode: Int? = null
            try {
                ws.ws(badToken) {
                    // Drain whatever the server sends (it must close at once).
                    for (frame in incoming) { /* drain */ }
                    closeCode = closeReason.await()?.code?.toInt()
                }
            } catch (_: Exception) {
                // A refused upgrade also counts as a rejected connect.
            }
            assertEquals(
                1008, closeCode,
                "WS connect with token=${badToken?.take(8) ?: "<none>"} must be closed with policy violation"
            )
        }
    }

    @Test
    fun testWsEventAckedToSenderAndBroadcastToOtherSession() = withApp { client ->
        val tokenA = registerOk(client, "alice")
        val tokenA2 = login(client, "alice") // second device, same account
        val ws = client.wsCapable()

        val eventId = UUID.randomUUID().toString()
        val session2Up = CompletableDeferred<Unit>()
        val ackToSender = CompletableDeferred<Pair<String, Long>>()
        val broadcast = CompletableDeferred<JsonObject>()

        coroutineScope {
            launch { // device B (second session of the same user)
                ws.ws(tokenA2) {
                    // Announce presence: post a self event and await its ack.
                    send(Frame.Text(envelope()))
                    val selfAck = withTimeout(15_000) { nextMessage() }
                    assertTrue(selfAck.containsKey("eventId"), "first frame to a session is its ack: $selfAck")
                    session2Up.complete(Unit)

                    // Now collect broadcasts ({seq, event} frames).
                    for (frame in incoming) {
                        val obj = frameJson(frame)
                        if (obj.containsKey("event")) {
                            broadcast.complete(obj)
                            break
                        }
                    }
                }
            }

            session2Up.await()

            launch { // device A
                ws.ws(tokenA) {
                    send(Frame.Text(envelope(eventId)))
                    // The ack {eventId, seq} — ignore any cross-session broadcast frames.
                    var ack: JsonObject? = null
                    while (ack == null) {
                        val obj = withTimeout(15_000) { nextMessage() }
                        if (obj.containsKey("eventId")) ack = obj
                    }
                    ackToSender.complete(eventId to ack!!["seq"]!!.jsonPrimitive.long)
                }
            }
        }

        // The sender got an ack with its eventId and an assigned seq.
        val (ackedId, seq) = ackToSender.await()
        assertEquals(eventId, ackedId)
        assertTrue(seq >= 1, "seq must be assigned, was $seq")

        // The other session of the same user received {seq, event} for it.
        val received = withTimeout(15_000) { broadcast.await() }
        assertEquals(seq, received["seq"]!!.jsonPrimitive.long, "broadcast seq matches the assigned seq")
        assertEquals(eventId, received["event"]!!.jsonObject["eventId"]!!.jsonPrimitive.content)
        assertEquals("TaskCompleted", received["event"]!!.jsonObject["type"]!!.jsonPrimitive.content)
    }

    @Test
    fun testWsSessionsOfOtherUsersReceiveNothing() = withApp { client ->
        val aliceToken = registerOk(client, "alice")
        val bobToken = registerOk(client, "bob")
        val ws = client.wsCapable()

        val bobReady = CompletableDeferred<Unit>()
        val aliceAcked = CompletableDeferred<Unit>()
        val bobSawUnexpectedFrame = CompletableDeferred<Boolean>()

        coroutineScope {
            launch { // bob's session
                ws.ws(bobToken) {
                    // Register presence via a self event's ack.
                    send(Frame.Text(envelope()))
                    val selfAck = withTimeout(15_000) { nextMessage() }
                    assertTrue(selfAck.containsKey("eventId"))
                    bobReady.complete(Unit)

                    // Once alice's event is committed and acked (plus a settle
                    // delay for any late broadcast), nothing extra may arrive.
                    aliceAcked.await()
                    delay(500)
                    bobSawUnexpectedFrame.complete(withTimeoutOrNull(500) { incoming.receive() } != null)
                }
            }

            bobReady.await()

            launch { // alice's session
                ws.ws(aliceToken) {
                    send(Frame.Text(envelope()))
                    val ack = withTimeout(15_000) { nextMessage() }
                    assertTrue(ack.containsKey("eventId"))
                    aliceAcked.complete(Unit)
                }
            }
        }

        assertFalse(bobSawUnexpectedFrame.await(), "bob's session must not receive alice's events")
    }

    @Test
    fun testWsEventsAppearInHttpCatchUp() = withApp { client ->
        val token = registerOk(client, "alice")
        val ws = client.wsCapable()
        val eventId = UUID.randomUUID().toString()
        var ackedSeq = -1L

        ws.ws(token) {
            send(Frame.Text(envelope(eventId)))
            val ack = withTimeout(15_000) { nextMessage() }
            ackedSeq = ack["seq"]!!.jsonPrimitive.long
        }
        assertTrue(ackedSeq >= 1, "WS delivery must be acked with a seq")

        // The same log serves HTTP catch-up: the WS-posted event is there.
        val response = client.get("/sync/events?since=0") { header("Authorization", "Bearer $token") }
        assertEquals(HttpStatusCode.OK, response.status)
        val events = json.parseToJsonElement(response.bodyAsText()).jsonObject["events"]!!.jsonArray
        assertEquals(1, events.size, "WS-posted event must be in the HTTP catch-up log")
        val row = events[0].jsonObject
        assertEquals(ackedSeq, row["seq"]!!.jsonPrimitive.long)
        assertEquals(eventId, row["event"]!!.jsonObject["eventId"]!!.jsonPrimitive.content)
    }

    @Test
    fun testWsRedeliveryIsIdempotentLikeHttp() = withApp { client ->
        val token = registerOk(client, "alice")
        val ws = client.wsCapable()
        val eventId = UUID.randomUUID().toString()
        val env = envelope(eventId)
        val seqs = mutableListOf<Long>()

        ws.ws(token) {
            repeat(2) {
                send(Frame.Text(env)) // same envelope twice
                val ack = withTimeout(15_000) { nextMessage() }
                seqs.add(ack["seq"]!!.jsonPrimitive.long)
            }
        }

        assertEquals(listOf(1L, 1L), seqs, "redelivery over WS must return the original seq")
        val response = client.get("/sync/events?since=0") { header("Authorization", "Bearer $token") }
        assertEquals(1, json.parseToJsonElement(response.bodyAsText()).jsonObject["events"]!!.jsonArray.size)
    }
}
