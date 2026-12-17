package com.cramagotchi.server

import io.ktor.client.HttpClient
import io.ktor.client.request.get
import io.ktor.client.request.header
import io.ktor.client.request.options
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
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import java.io.File
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

/**
 * QA suite for gaps the per-side tests could not see:
 *  - the checkpoint body shared with the web client (contract/sync-checkpoint.json,
 *    also read by sync-api.service.spec.ts, so neither side can drift alone);
 *  - CORS: every app shell calls this server cross-origin.
 */
class SyncHardeningTest {

    private fun withApp(block: suspend (HttpClient) -> Unit) = testApplication {
        application { module(freshDatabaseUrl()) }
        block(createClient { })
    }

    private suspend fun register(client: HttpClient, username: String): HttpResponse =
        client.post("/auth/register") {
            contentType(ContentType.Application.Json)
            setBody("""{"username":"$username","password":"correct horse battery"}""")
        }

    private suspend fun tokenFor(client: HttpClient, username: String = "alice"): String {
        val response = register(client, username)
        assertEquals(HttpStatusCode.Created, response.status)
        return Json.parseToJsonElement(response.bodyAsText()).jsonObject["token"]!!.jsonPrimitive.content
    }

    private suspend fun putCheckpoint(client: HttpClient, token: String, body: String): HttpResponse =
        client.put("/sync/checkpoint") {
            header("Authorization", "Bearer $token")
            contentType(ContentType.Application.Json)
            setBody(body)
        }

    private suspend fun getEvents(client: HttpClient, token: String): HttpResponse =
        client.get("/sync/events?since=0") { header("Authorization", "Bearer $token") }

    // ── shared client/server contract ─────────────────────────

    @Test
    fun testSharedCheckpointContractRoundTrips() = withApp { client ->
        val contract = File("../contract/sync-checkpoint.json").readText()
        val token = tokenFor(client)

        assertEquals(HttpStatusCode.NoContent, putCheckpoint(client, token, contract).status)

        val view = Json.parseToJsonElement(getEvents(client, token).bodyAsText()).jsonObject
        assertEquals(Json.parseToJsonElement(contract), view["checkpoint"])
    }

    // ── CORS ──────────────────────────────────────────────────

    /** Web dev server, live site, desktop shell (random port), Android shell. */
    private val shellOrigins = listOf(
        "http://localhost:4200",
        "https://cramagotchi-pages.arch-box.net",
        "http://127.0.0.1:53412",
        "https://appassets.androidplatform.net"
    )

    private suspend fun assertPreflightAllows(
        client: HttpClient, origin: String, path: String, method: String, vararg headers: String
    ) {
        val response = client.options(path) {
            header("Origin", origin)
            header("Access-Control-Request-Method", method)
            header("Access-Control-Request-Headers", headers.joinToString(","))
        }
        val what = "$method $path from $origin"
        assertTrue(response.status.value in 200..299, "$what: preflight answered ${response.status}")
        assertTrue(
            response.headers["Access-Control-Allow-Origin"] in listOf(origin, "*"), "$what: origin not allowed"
        )
        // GET and POST are always permitted by browsers; others must be listed.
        if (method !in listOf("GET", "POST")) assertTrue(
            response.headers["Access-Control-Allow-Methods"].orEmpty().contains(method), "$what: method not allowed"
        )
        val allowed = response.headers["Access-Control-Allow-Headers"].orEmpty().lowercase()
        for (name in headers) assertTrue(allowed.contains(name), "$what: header $name not allowed")
    }

    @Test
    fun testPreflightAllowsEveryShellOnEveryAuthenticatedCall() = withApp { client ->
        for (origin in shellOrigins) {
            assertPreflightAllows(client, origin, "/auth/login", "POST", "content-type")
            assertPreflightAllows(client, origin, "/sync/events", "GET", "authorization")
            assertPreflightAllows(client, origin, "/sync/events", "POST", "authorization", "content-type")
            assertPreflightAllows(client, origin, "/sync/checkpoint", "PUT", "authorization", "content-type")
            assertPreflightAllows(client, origin, "/players/ABC1234", "PUT", "x-device-token", "content-type")
        }
    }

    @Test
    fun testActualResponsesCarryTheAllowOriginHeader() = withApp { client ->
        for (origin in shellOrigins) {
            val response = client.post("/players") { header("Origin", origin) }
            assertEquals(HttpStatusCode.Created, response.status)
            assertTrue(response.headers["Access-Control-Allow-Origin"] in listOf(origin, "*"), origin)
        }
    }
}
