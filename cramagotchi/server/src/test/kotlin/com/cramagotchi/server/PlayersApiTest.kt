package com.cramagotchi.server

import com.cramagotchi.engine.CramagotchiEngine
import com.cramagotchi.sync.FriendCode
import com.cramagotchi.sync.PlayerSnapshot
import com.cramagotchi.sync.SnapshotBuilder
import io.ktor.client.HttpClient
import io.ktor.client.request.header
import io.ktor.client.request.post
import io.ktor.client.request.put
import io.ktor.client.request.get
import io.ktor.client.request.setBody
import io.ktor.client.statement.HttpResponse
import io.ktor.client.statement.bodyAsText
import io.ktor.http.ContentType
import io.ktor.http.HttpStatusCode
import io.ktor.http.contentType
import io.ktor.server.testing.ApplicationTestBuilder
import io.ktor.server.testing.testApplication
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import java.util.UUID
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
import kotlin.test.assertTrue

/**
 * Integration tests for the snapshot backend (phase 2, docs/PHASE2-BACKEND.md).
 *
 * Contract:
 *  - `POST /players` mints a valid Crockford friend code + device token;
 *    every registration is a fresh identity.
 *  - `PUT /players/{code}` (auth: device token) stores the snapshot verbatim;
 *    `GET /players/{code}` returns exactly what was stored.
 *  - Wrong token → 401 and the stored snapshot is untouched; unknown code →
 *    404; malformed body → 400.
 *  - `PUT /players/{code}/friends` records a one-way link, idempotently,
 *    behind the owner's device token; unknown/invalid friend codes are
 *    rejected (404 / 400).
 */
class PlayersApiTest {

    private val baseTime = 1_700_000_000_000.0

    private val json = Json { encodeDefaults = true; ignoreUnknownKeys = true }

    /** Fresh in-memory DB per test app: no cross-test bleed. */
    private fun withApp(block: suspend (HttpClient) -> Unit): Unit = testApplication {
        application {
            module("jdbc:h2:mem:${UUID.randomUUID()};MODE=PostgreSQL;DB_CLOSE_DELAY=-1")
        }
        block(createClient { })
    }

    /** Register a player; returns (code, deviceToken). */
    private suspend fun register(client: HttpClient): Pair<String, String> {
        val response = client.post("/players")
        assertEquals(HttpStatusCode.Created, response.status)
        val body: JsonObject = json.parseToJsonElement(response.bodyAsText()).jsonObject
        val code = body["code"]!!.jsonPrimitive.content
        val token = body["deviceToken"]!!.jsonPrimitive.content
        return code to token
    }

    /** A snapshot built from a real engine state (shared KMP builder). */
    private fun snapshot(code: String): PlayerSnapshot {
        val state = CramagotchiEngine.createInitialState("Munch", baseTime, seedHueRng = 0.25)
        return SnapshotBuilder.build(state, code, "Jo", baseTime)
    }

    private suspend fun putSnapshot(
        client: HttpClient,
        code: String,
        token: String,
        snapshot: PlayerSnapshot = snapshot(code)
    ): HttpResponse = client.put("/players/$code") {
        header(DEVICE_TOKEN_HEADER, token)
        contentType(ContentType.Application.Json)
        setBody(json.encodeToString(PlayerSnapshot.serializer(), snapshot))
    }

    private suspend fun addFriend(
        client: HttpClient,
        ownerCode: String,
        ownerToken: String,
        friendCode: String
    ): HttpResponse = client.put("/players/$ownerCode/friends") {
        header(DEVICE_TOKEN_HEADER, ownerToken)
        contentType(ContentType.Application.Json)
        setBody("""{"code":"$friendCode"}""")
    }

    // ── registration ─────────────────────────────────────────

    @Test
    fun testRegisterReturnsValidCodeAndToken() = withApp { client ->
        val (code, token) = register(client)
        assertTrue(FriendCode.isValid(code), "minted code must be a valid Crockford code: $code")
        assertTrue(token.isNotBlank())
    }

    @Test
    fun testEveryRegistrationIsAFreshIdentity() = withApp { client ->
        val (codeA, tokenA) = register(client)
        val (codeB, tokenB) = register(client)
        assertNotEquals(codeA, codeB)
        assertNotEquals(tokenA, tokenB)
    }

    // ── snapshot push / pull ─────────────────────────────────

    @Test
    fun testSnapshotPushThenPullRoundTrip() = withApp { client ->
        val (code, token) = register(client)
        val snapshot = snapshot(code).copy(displayName = "Ada")

        assertEquals(HttpStatusCode.NoContent, putSnapshot(client, code, token, snapshot).status)

        val response = client.get("/players/$code")
        assertEquals(HttpStatusCode.OK, response.status)
        val pulled = json.decodeFromString(PlayerSnapshot.serializer(), response.bodyAsText())
        assertEquals(snapshot, pulled)
    }

    @Test
    fun testWrongTokenCannotOverwriteASnapshot() = withApp { client ->
        val (codeA, tokenA) = register(client)
        val (codeB, tokenB) = register(client)

        // A pushes an honest snapshot first.
        assertEquals(HttpStatusCode.NoContent, putSnapshot(client, codeA, tokenA).status)

        // B's token is valid — but it is the wrong token for A.
        val intruder = putSnapshot(client, codeA, tokenB, snapshot(codeA).copy(displayName = "Evil"))
        assertEquals(HttpStatusCode.Unauthorized, intruder.status)

        // A's stored snapshot is untouched.
        val pulled = json.decodeFromString(
            PlayerSnapshot.serializer(),
            client.get("/players/$codeA").bodyAsText()
        )
        assertEquals("Jo", pulled.displayName)
    }

    @Test
    fun testPutWithoutTokenIsRejected() = withApp { client ->
        val (code, _) = register(client)
        val response = client.put("/players/$code") {
            setBody(json.encodeToString(PlayerSnapshot.serializer(), snapshot(code)))
        }
        assertEquals(HttpStatusCode.Unauthorized, response.status)
    }

    @Test
    fun testPutUnknownCodeIsNotFound() = withApp { client ->
        val response = client.put("/players/ZZZZZZ") {
            header(DEVICE_TOKEN_HEADER, "any-token")
            setBody(json.encodeToString(PlayerSnapshot.serializer(), snapshot("ZZZZZZ")))
        }
        assertEquals(HttpStatusCode.NotFound, response.status)
    }

    @Test
    fun testGetUnknownCodeIsNotFound() = withApp { client ->
        assertEquals(HttpStatusCode.NotFound, client.get("/players/ZZZZZZ").status)
    }

    @Test
    fun testMalformedSnapshotBodyIsRejected() = withApp { client ->
        val (code, token) = register(client)
        val response = client.put("/players/$code") {
            header(DEVICE_TOKEN_HEADER, token)
            setBody("this is not json")
        }
        assertEquals(HttpStatusCode.BadRequest, response.status)
    }

    // ── friend links ─────────────────────────────────────────

    @Test
    fun testAddFriendIsIdempotent() = withApp { client ->
        val (codeA, tokenA) = register(client)
        val (codeB, _) = register(client)

        assertEquals(HttpStatusCode.OK, addFriend(client, codeA, tokenA, codeB).status)
        // Re-adding the same friend must not fail (idempotent link).
        assertEquals(HttpStatusCode.OK, addFriend(client, codeA, tokenA, codeB).status)
    }

    @Test
    fun testAddFriendWithUnknownCodeIsNotFound() = withApp { client ->
        val (codeA, tokenA) = register(client)
        // Valid Crockford shape, but nobody registered under it.
        assertEquals(HttpStatusCode.NotFound, addFriend(client, codeA, tokenA, "AAAAAA").status)
    }

    @Test
    fun testAddFriendWithInvalidCodeIsBadRequest() = withApp { client ->
        val (codeA, tokenA) = register(client)
        // "AB-U-12" normalizes to "ABU12": U has no Crockford mapping → invalid.
        assertEquals(HttpStatusCode.BadRequest, addFriend(client, codeA, tokenA, "AB-U-12").status)
    }

    @Test
    fun testAddFriendRequiresOwnersToken() = withApp { client ->
        val (codeA, _) = register(client)
        val (codeB, _) = register(client)
        val response = client.put("/players/$codeA/friends") {
            setBody("""{"code":"$codeB"}""")
        }
        assertEquals(HttpStatusCode.Unauthorized, response.status)
    }
}
