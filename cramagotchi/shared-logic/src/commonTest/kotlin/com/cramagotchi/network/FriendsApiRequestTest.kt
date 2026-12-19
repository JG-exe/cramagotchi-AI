package com.cramagotchi.network

import com.cramagotchi.engine.CramagotchiEngine
import com.cramagotchi.sync.PlayerSnapshot
import com.cramagotchi.sync.SnapshotBuilder
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue

/**
 * TDD suite for the shared snapshot-API contract (phase 2 milestone 3,
 * docs/PHASE2-BACKEND.md). The transports are dumb; everything about paths,
 * headers, DTO shapes and status semantics is pinned here.
 */
class FriendsApiRequestTest {

    private val baseTime = 1_700_000_000_000.0
    private val json = Json { encodeDefaults = true; ignoreUnknownKeys = true }

    private fun snapshot(code: String): PlayerSnapshot {
        val state = CramagotchiEngine.createInitialState("Munch", baseTime, seedHueRng = 0.25)
        return SnapshotBuilder.build(state, code, "Jo", baseTime)
    }

    // ── request building ─────────────────────────────────────

    @Test
    fun testRegisterRequestShape() {
        val spec = FriendsApiRequests.registerRequest()
        assertEquals("POST", spec.method)
        assertEquals("/players", spec.path)
        assertNull(spec.body)
        assertTrue(!spec.headers.containsKey("X-Device-Token"))
    }

    @Test
    fun testPushSnapshotRequestCarriesTokenAndBody() {
        val spec = FriendsApiRequests.pushSnapshotRequest("ABCD123", "tok-1", snapshot("ABCD123"))
        assertEquals("PUT", spec.method)
        assertEquals("/players/ABCD123", spec.path)
        assertEquals("tok-1", spec.headers["X-Device-Token"])
        assertNotNull(spec.body)
        val parsed = json.parseToJsonElement(spec.body!!).jsonObject
        assertEquals("ABCD123", parsed["code"]!!.jsonPrimitive.content)
        assertEquals("Jo", parsed["displayName"]!!.jsonPrimitive.content)
    }

    @Test
    fun testFetchSnapshotRequestShape() {
        val spec = FriendsApiRequests.fetchSnapshotRequest("ABCD123")
        assertEquals("GET", spec.method)
        assertEquals("/players/ABCD123", spec.path)
        assertNull(spec.body)
    }

    @Test
    fun testAddFriendRequestShape() {
        val spec = FriendsApiRequests.addFriendRequest("ABCD123", "tok-1", "WXYZ789")
        assertEquals("PUT", spec.method)
        assertEquals("/players/ABCD123/friends", spec.path)
        assertEquals("tok-1", spec.headers["X-Device-Token"])
        assertEquals("""{"code":"WXYZ789"}""", spec.body)
    }

    // ── response parsing ─────────────────────────────────────

    @Test
    fun testRegisterResponse201Parses() {
        val outcome = FriendsApiRequests.parseRegister(201, """{"code":"ABCD123","deviceToken":"tok-1"}""")
        assertEquals("ABCD123", outcome.registration?.code)
        assertEquals("tok-1", outcome.registration?.deviceToken)
        assertNull(outcome.failure)
    }

    @Test
    fun testRegisterServerFailureMaps() {
        val outcome = FriendsApiRequests.parseRegister(500, "oops")
        assertNull(outcome.registration)
        assertEquals(NetworkErrorKind.SERVER_ERROR, outcome.failure?.kind)
        assertEquals(500, outcome.failure?.status)
    }

    @Test
    fun testRegisterMalformedBodyMaps() {
        // 201 with a body that is not the registration shape must not crash.
        val outcome = FriendsApiRequests.parseRegister(201, "not json")
        assertNull(outcome.registration)
        assertEquals(NetworkErrorKind.MALFORMED, outcome.failure?.kind)
    }

    @Test
    fun testPushSuccessParsesToNullFailure() {
        assertNull(FriendsApiRequests.parsePush(204))
    }

    @Test
    fun testPushFailureKindsMap() {
        assertEquals(NetworkErrorKind.BAD_REQUEST, FriendsApiRequests.parsePush(400)?.kind)
        assertEquals(NetworkErrorKind.UNAUTHORIZED, FriendsApiRequests.parsePush(401)?.kind)
        assertEquals(NetworkErrorKind.NOT_FOUND, FriendsApiRequests.parsePush(404)?.kind)
        assertEquals(NetworkErrorKind.SERVER_ERROR, FriendsApiRequests.parsePush(500)?.kind)
    }

    @Test
    fun testSnapshotResponseRoundTrip() {
        val original = snapshot("ABCD123")
        val wire = json.encodeToString(PlayerSnapshot.serializer(), original)
        val outcome = FriendsApiRequests.parseSnapshot(200, wire)
        assertEquals(original, outcome.snapshot)
        assertNull(outcome.failure)
    }

    @Test
    fun testSnapshotFailureKindsMap() {
        assertEquals(NetworkErrorKind.NOT_FOUND, FriendsApiRequests.parseSnapshot(404, "")?.failure?.kind)
        assertEquals(NetworkErrorKind.UNAUTHORIZED, FriendsApiRequests.parseSnapshot(401, "")?.failure?.kind)
        assertEquals(NetworkErrorKind.SERVER_ERROR, FriendsApiRequests.parseSnapshot(500, "")?.failure?.kind)
    }

    @Test
    fun testSnapshotMalformedBodyMaps() {
        val outcome = FriendsApiRequests.parseSnapshot(200, "this is not a snapshot")
        assertNull(outcome.snapshot)
        assertEquals(NetworkErrorKind.MALFORMED, outcome.failure?.kind)
    }

    @Test
    fun testAddFriendSuccessParsesToNullFailure() {
        assertNull(FriendsApiRequests.parseAddFriend(200))
    }

    @Test
    fun testAddFriendFailureKindsMap() {
        assertEquals(NetworkErrorKind.BAD_REQUEST, FriendsApiRequests.parseAddFriend(400)?.kind)
        assertEquals(NetworkErrorKind.UNAUTHORIZED, FriendsApiRequests.parseAddFriend(401)?.kind)
        assertEquals(NetworkErrorKind.NOT_FOUND, FriendsApiRequests.parseAddFriend(404)?.kind)
    }
}
