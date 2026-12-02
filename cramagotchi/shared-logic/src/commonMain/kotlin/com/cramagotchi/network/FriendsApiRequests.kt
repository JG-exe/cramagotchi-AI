package com.cramagotchi.network

import com.cramagotchi.export.TsExport
import com.cramagotchi.sync.PlayerSnapshot
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive

private val json = Json { encodeDefaults = true; ignoreUnknownKeys = true }

private const val DEVICE_TOKEN_HEADER = "X-Device-Token"
private const val CONTENT_TYPE_HEADER = "Content-Type"
private const val JSON_CONTENT_TYPE = "application/json"

/**
 * Builds and parses every snapshot-API exchange (docs/PHASE2-BACKEND.md) in
 * one shared place. The transports are per-platform and dumb — they only
 * execute an [HttpRequestSpec] and hand back (status, body); ALL knowledge
 * of paths, headers, DTO shapes and status semantics lives here, so web,
 * Android and desktop can never drift from the server contract.
 */
@TsExport
object FriendsApiRequests {

    // ── request building ─────────────────────────────────────

    /** `POST /players` — mint a friend code + device token. */
    fun registerRequest(): HttpRequestSpec =
        HttpRequestSpec(method = "POST", path = "/players")

    /** `PUT /players/{code}` — upload a snapshot (device-token guarded). */
    fun pushSnapshotRequest(code: String, deviceToken: String, snapshot: PlayerSnapshot): HttpRequestSpec =
        HttpRequestSpec(
            method = "PUT",
            path = "/players/$code",
            headers = mapOf(
                DEVICE_TOKEN_HEADER to deviceToken,
                CONTENT_TYPE_HEADER to JSON_CONTENT_TYPE
            ),
            body = json.encodeToString(PlayerSnapshot.serializer(), snapshot)
        )

    /** `GET /players/{code}` — read a snapshot (the code is the grant). */
    fun fetchSnapshotRequest(code: String): HttpRequestSpec =
        HttpRequestSpec(method = "GET", path = "/players/$code")

    /** `PUT /players/{owner}/friends` — one-way friend link (token guarded). */
    fun addFriendRequest(ownerCode: String, deviceToken: String, friendCode: String): HttpRequestSpec =
        HttpRequestSpec(
            method = "PUT",
            path = "/players/$ownerCode/friends",
            headers = mapOf(
                DEVICE_TOKEN_HEADER to deviceToken,
                CONTENT_TYPE_HEADER to JSON_CONTENT_TYPE
            ),
            body = """{"code":"$friendCode"}"""
        )

    // ── response parsing ─────────────────────────────────────

    /** 201 → registration; anything else maps to a [NetworkFailure]. */
    fun parseRegister(status: Int, body: String): RegisterOutcome {
        if (status != 201) return RegisterOutcome(failure = failureFor(status))
        return try {
            val obj = Json.parseToJsonElement(body).jsonObject
            RegisterOutcome(
                registration = Registration(
                    code = obj.getValue("code").jsonPrimitive.content,
                    deviceToken = obj.getValue("deviceToken").jsonPrimitive.content
                )
            )
        } catch (_: Exception) {
            RegisterOutcome(failure = NetworkFailure(NetworkErrorKind.MALFORMED, status))
        }
    }

    /** 204 → null (success); 400/401/404/5xx → the matching failure. */
    fun parsePush(status: Int): NetworkFailure? =
        if (status in 200..299) null else failureFor(status)

    /** 200 → parsed snapshot; 404 etc. → failure; bad body → MALFORMED. */
    fun parseSnapshot(status: Int, body: String): SnapshotOutcome {
        if (status != 200) return SnapshotOutcome(failure = failureFor(status))
        return try {
            SnapshotOutcome(snapshot = json.decodeFromString(PlayerSnapshot.serializer(), body))
        } catch (_: Exception) {
            SnapshotOutcome(failure = NetworkFailure(NetworkErrorKind.MALFORMED, status))
        }
    }

    /** Same status semantics as [parsePush]. */
    fun parseAddFriend(status: Int): NetworkFailure? = parsePush(status)

    private fun failureFor(status: Int): NetworkFailure = NetworkFailure(
        kind = when (status) {
            400 -> NetworkErrorKind.BAD_REQUEST
            401 -> NetworkErrorKind.UNAUTHORIZED
            404 -> NetworkErrorKind.NOT_FOUND
            else -> NetworkErrorKind.SERVER_ERROR
        },
        status = status
    )
}
