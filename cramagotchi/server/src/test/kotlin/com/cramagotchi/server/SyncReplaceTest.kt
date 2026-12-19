package com.cramagotchi.server

import io.ktor.client.HttpClient
import io.ktor.client.plugins.websocket.WebSockets
import io.ktor.client.plugins.websocket.webSocketSession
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
import io.ktor.websocket.Frame
import io.ktor.websocket.close
import io.ktor.websocket.readText
import kotlinx.coroutines.withTimeout
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.long
import java.util.UUID
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

/**
 * PUT /sync/state: the user chose to overwrite their account with the save on
 * one device. Contract:
 *  - the event log is wiped and the uploaded save becomes the only state;
 *  - seqs keep rising, so a device that synced before can tell it is behind;
 *  - catch-up carries replacedSeq, which tells that device to drop its copy;
 *  - leftovers of the old state can not come back through a late checkpoint;
 *  - connected devices are told at once, with a {head} frame.
 */
class SyncReplaceTest {

    private val old = """{"monster":{"name":"Old"}}"""
    private val new = """{"monster":{"name":"New"}}"""

    private fun withApp(block: suspend (HttpClient) -> Unit) = testApplication {
        application { module(freshDatabaseUrl()) }
        block(createClient { install(WebSockets) })
    }

    private suspend fun tokenFor(client: HttpClient, username: String = "alice"): String {
        val response = client.post("/auth/register") {
            contentType(ContentType.Application.Json)
            setBody("""{"username":"$username","password":"correct horse battery"}""")
        }
        assertEquals(HttpStatusCode.Created, response.status)
        return parse(response)["token"]!!.jsonPrimitive.content
    }

    private suspend fun parse(response: HttpResponse): JsonObject =
        Json.parseToJsonElement(response.bodyAsText()).jsonObject

    /** Appends [count] events and returns the last seq. */
    private suspend fun postEvents(client: HttpClient, token: String, count: Int): Long {
        val body = List(count) {
            """{"eventId":"${UUID.randomUUID()}","type":"TaskAdded","payload":{},"clientTs":1}"""
        }
        val response = client.post("/sync/events") {
            header("Authorization", "Bearer $token")
            contentType(ContentType.Application.Json)
            setBody(body.joinToString(",", "[", "]"))
        }
        assertEquals(HttpStatusCode.OK, response.status)
        return Json.parseToJsonElement(response.bodyAsText()).jsonArray
            .last().jsonObject["seq"]!!.jsonPrimitive.long
    }

    private suspend fun putCheckpoint(client: HttpClient, token: String, seq: Long, state: String): HttpResponse =
        client.put("/sync/checkpoint") {
            header("Authorization", "Bearer $token")
            contentType(ContentType.Application.Json)
            setBody("""{"seq":$seq,"stateJson":$state}""")
        }

    private suspend fun replace(client: HttpClient, token: String?, body: String): HttpResponse =
        client.put("/sync/state") {
            if (token != null) header("Authorization", "Bearer $token")
            contentType(ContentType.Application.Json)
            setBody(body)
        }

    private suspend fun replaceOk(client: HttpClient, token: String): Long {
        val response = replace(client, token, """{"stateJson":$new}""")
        assertEquals(HttpStatusCode.OK, response.status)
        return parse(response)["seq"]!!.jsonPrimitive.long
    }

    private suspend fun catchUp(client: HttpClient, token: String, since: Long): JsonObject =
        parse(client.get("/sync/events?since=$since") { header("Authorization", "Bearer $token") })

    private fun JsonObject.state(): String? = (this["checkpoint"] as? JsonObject)?.get("stateJson")?.toString()

    @Test
    fun testReplaceWipesTheLogAndServesOnlyTheNewState() = withApp { client ->
        val token = tokenFor(client)
        val before = postEvents(client, token, 3)
        putCheckpoint(client, token, before, old)

        val seq = replaceOk(client, token)

        assertTrue(seq > before, "override seq $seq must be past the old head $before")
        val fresh = catchUp(client, token, 0)
        assertEquals(0, fresh["events"]!!.jsonArray.size)
        assertEquals(new, fresh.state())
        assertEquals(seq, fresh["checkpoint"]!!.jsonObject["seq"]!!.jsonPrimitive.long)
    }

    @Test
    fun testADeviceThatSyncedBeforeLearnsItsCopyIsVoid() = withApp { client ->
        val token = tokenFor(client)
        val before = postEvents(client, token, 3)

        val seq = replaceOk(client, token)

        val behind = catchUp(client, token, before)
        assertEquals(seq, behind["replacedSeq"]!!.jsonPrimitive.long)
        assertEquals(new, behind.state())
    }

    @Test
    fun testEventsAfterTheOverrideContinueItsSeq() = withApp { client ->
        val token = tokenFor(client)
        postEvents(client, token, 3)
        val seq = replaceOk(client, token)

        assertEquals(seq + 1, postEvents(client, token, 1))
        assertEquals(1, catchUp(client, token, seq)["events"]!!.jsonArray.size)
    }

    @Test
    fun testALateCheckpointOfTheOldStateIsRejected() = withApp { client ->
        val token = tokenFor(client)
        val before = postEvents(client, token, 3)
        val seq = replaceOk(client, token)

        assertEquals(HttpStatusCode.Conflict, putCheckpoint(client, token, before, old).status)
        assertEquals(new, catchUp(client, token, 0).state())

        // A device that has the override may checkpoint as usual.
        assertEquals(HttpStatusCode.NoContent, putCheckpoint(client, token, seq, new).status)
    }

    @Test
    fun testOnlyTheOwnersAccountIsReplaced() = withApp { client ->
        val alice = tokenFor(client)
        val bob = tokenFor(client, "bob")
        postEvents(client, bob, 2)
        putCheckpoint(client, bob, 2, old)

        replaceOk(client, alice)

        val bobs = catchUp(client, bob, 0)
        assertEquals(2, bobs["events"]!!.jsonArray.size)
        assertEquals(old, bobs.state())
    }

    @Test
    fun testARejectedReplaceDeletesNothing() = withApp { client ->
        val token = tokenFor(client)
        postEvents(client, token, 2)

        val valid = """{"stateJson":$new}"""
        assertEquals(HttpStatusCode.Unauthorized, replace(client, null, valid).status)
        assertEquals(HttpStatusCode.Unauthorized, replace(client, "garbage", valid).status)
        for (body in listOf("{}", """{"stateJson":"text"}""", "not json")) {
            assertEquals(HttpStatusCode.BadRequest, replace(client, token, body).status, body)
        }

        assertEquals(2, catchUp(client, token, 0)["events"]!!.jsonArray.size)
    }

    @Test
    fun testConnectedDevicesAreToldAtOnce() = withApp { client ->
        val token = tokenFor(client)
        postEvents(client, token, 2)
        val socket = client.webSocketSession("/sync/ws?token=$token")
        suspend fun nextHead(): Long = withTimeout(5_000) {
            val frame = socket.incoming.receive() as Frame.Text
            Json.parseToJsonElement(frame.readText()).jsonObject["head"]!!.jsonPrimitive.long
        }
        assertEquals(2, nextHead()) // greeting

        val seq = replaceOk(client, token)

        assertEquals(seq, nextHead())
        socket.close()

        // A device connecting later is greeted with the override as well.
        val later = client.webSocketSession("/sync/ws?token=$token")
        val greeting = withTimeout(5_000) { later.incoming.receive() as Frame.Text }
        assertEquals(seq, Json.parseToJsonElement(greeting.readText()).jsonObject["head"]!!.jsonPrimitive.long)
        later.close()
    }
}
