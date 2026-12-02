package com.cramagotchi.network

import com.cramagotchi.export.TsExport
import com.cramagotchi.sync.PlayerSnapshot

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
    fun registerRequest(): HttpRequestSpec = TODO("Phase 2 implementation (review-gated)")

    /** `PUT /players/{code}` — upload a snapshot (device-token guarded). */
    fun pushSnapshotRequest(code: String, deviceToken: String, snapshot: PlayerSnapshot): HttpRequestSpec =
        TODO("Phase 2 implementation (review-gated)")

    /** `GET /players/{code}` — read a snapshot (the code is the grant). */
    fun fetchSnapshotRequest(code: String): HttpRequestSpec =
        TODO("Phase 2 implementation (review-gated)")

    /** `PUT /players/{owner}/friends` — one-way friend link (token guarded). */
    fun addFriendRequest(ownerCode: String, deviceToken: String, friendCode: String): HttpRequestSpec =
        TODO("Phase 2 implementation (review-gated)")

    // ── response parsing ─────────────────────────────────────

    /** 201 → registration; anything else maps to a [NetworkFailure]. */
    fun parseRegister(status: Int, body: String): RegisterOutcome =
        TODO("Phase 2 implementation (review-gated)")

    /** 204 → null (success); 400/401/404/5xx → the matching failure. */
    fun parsePush(status: Int): NetworkFailure? =
        TODO("Phase 2 implementation (review-gated)")

    /** 200 → parsed snapshot; 404 etc. → failure; bad body → MALFORMED. */
    fun parseSnapshot(status: Int, body: String): SnapshotOutcome =
        TODO("Phase 2 implementation (review-gated)")

    /** Same status semantics as [parsePush]. */
    fun parseAddFriend(status: Int): NetworkFailure? =
        TODO("Phase 2 implementation (review-gated)")
}
