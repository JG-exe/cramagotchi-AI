package com.cramagotchi.server

import io.ktor.http.HttpStatusCode
import io.ktor.server.application.ApplicationCall
import io.ktor.server.request.receive
import io.ktor.server.response.respond
import io.ktor.server.routing.Route
import io.ktor.server.routing.get
import io.ktor.server.routing.post
import io.ktor.server.routing.put
import io.ktor.server.routing.route
import io.ktor.server.websocket.webSocket
import io.ktor.websocket.CloseReason
import io.ktor.websocket.Frame
import io.ktor.websocket.WebSocketSession
import io.ktor.websocket.close
import io.ktor.websocket.readText
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.jsonObject
import java.util.UUID
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.CopyOnWriteArraySet

/**
 * Sync API (phase 3, docs/PHASE3-ACCOUNTS-SYNC.md, plan items 8-11): the
 * server is a sequencer and broadcaster and runs NO game logic. Event
 * payloads are opaque JSON objects; the server only assigns per-user
 * sequence numbers, stores the log, and fans events out.
 *
 * WS auth mechanism (chosen + documented): the session token is passed as a
 * query parameter at connect time — `GET /sync/ws?token=<token>` — mirroring
 * the HTTP Bearer contract. A connect without a token, with a garbage token
 * or with a revoked token completes the handshake but is closed IMMEDIATELY
 * by the server with close code 1008 (policy violation) before joining the
 * hub; nothing is ever processed on it. (Query parameter over header because
 * browser WebSocket APIs cannot set custom headers.)
 */

private val syncJson = Json { encodeDefaults = true; ignoreUnknownKeys = true }

/** One client event: payload is an opaque JSON object the server never inspects. */
@Serializable
data class SyncEnvelope(
    val eventId: String,
    val type: String,
    val payload: JsonObject,
    val clientTs: Long
) {
    /** The validated UUID form of [eventId]; null when eventId is not a UUID. */
    val eventIdAsUuid: UUID? get() = runCatching { UUID.fromString(eventId) }.getOrNull()

    /** The payload serialized for storage / broadcast frames. */
    val payloadJson: String get() = syncJson.encodeToString(JsonObject.serializer(), payload)

    /** Validity per the wire contract: UUID eventId, non-blank type, object payload. */
    val isValid: Boolean
        get() = eventIdAsUuid != null && type.isNotBlank()
}

/** A persisted event's ack to its sender. */
@Serializable
data class SyncAck(val eventId: String, val seq: Long)

/** Greeting on a new WS session: the log's highest seq at that moment. */
@Serializable
data class SyncHead(val head: Long)

/** A catch-up row: the assigned seq plus the event's full envelope. */
@Serializable
data class SyncEventOut(val seq: Long, val event: SyncEnvelope)

/** The user's latest checkpoint. */
@Serializable
data class CheckpointOut(val seq: Long, val stateJson: JsonObject)

/** GET /sync/events response. */
@Serializable
data class SyncCatchUp(
    val events: List<SyncEventOut>,
    val checkpoint: CheckpointOut?,
    /** Seq of the last full override (0 = never): state synced before it is void. */
    val replacedSeq: Long
)

/** PUT /sync/checkpoint body; stateJson is an opaque JSON object. */
@Serializable
data class CheckpointPut(val seq: Long, val stateJson: JsonObject)

/** PUT /sync/state body; stateJson is an opaque JSON object. */
@Serializable
data class StatePut(val stateJson: JsonObject)

/** PUT /sync/state response: the override's seq. */
@Serializable
data class StateReplaced(val seq: Long)

/**
 * Per-user fan-out hub. Sessions join after authenticating; broadcasts go to
 * every session of the user except the sender's own.
 */
class SyncHub {
    private val sessions = ConcurrentHashMap<UUID, CopyOnWriteArraySet<WebSocketSession>>()

    fun join(userId: UUID, session: WebSocketSession) {
        sessions.getOrPut(userId) { CopyOnWriteArraySet() }.add(session)
    }

    fun leave(userId: UUID, session: WebSocketSession) {
        sessions[userId]?.let { set ->
            set.remove(session)
            if (set.isEmpty()) sessions.remove(userId, set)
        }
    }

    /**
     * Broadcast [message] to every session of [userId] except [except].
     * Happens AFTER the DB commit (callers persist first); a missed delivery
     * is harmless — catch-up over HTTP covers it (at-least-once + idempotent
     * replay). Broken sessions are silently dropped from the hub.
     */
    suspend fun broadcast(userId: UUID, except: WebSocketSession?, message: String) {
        for (session in sessions[userId] ?: emptySet()) {
            if (session === except) continue
            runCatching { (session as WebSocketSession).send(Frame.Text(message)) }
                .onFailure { leave(userId, session) }
        }
    }
}

/** Convert a stored row back into its wire envelope (payload stays verbatim). */
private fun StoredSyncEvent.toEnvelope(): SyncEnvelope? = runCatching {
    SyncEnvelope(
        eventId = eventId,
        type = type,
        payload = syncJson.parseToJsonElement(payloadJson).jsonObject,
        clientTs = clientTs
    )
}.getOrNull()

private fun StoredCheckpoint.toOut(): CheckpointOut? = runCatching {
    CheckpointOut(seq, syncJson.parseToJsonElement(stateJson).jsonObject)
}.getOrNull()

/** Bearer-session auth shared by the sync endpoints; null → respond 401. */
private suspend fun ApplicationCall.authenticatedUserId(db: Db): UUID? {
    val token = bearerToken() ?: return null
    return db.sessionUserId(token)
}

fun Route.syncRoutes(db: Db, hub: SyncHub) {
    route("/sync") {
        /**
         * Append a batch of envelopes. seq = max(seq)+1 per user inside one
         * transaction; repeated eventIds are idempotent no-ops acked with the
         * original seq. Acks come back in submission order. After commit the
         * events are broadcast to the user's other (WS) sessions.
         */
        post("/events") {
            val userId = call.authenticatedUserId(db)
                ?: return@post call.respond(HttpStatusCode.Unauthorized)
            val envelopes = try {
                call.receive<List<SyncEnvelope>>()
            } catch (_: Exception) {
                return@post call.respond(HttpStatusCode.BadRequest)
            }
            if (envelopes.isEmpty()) return@post call.respond(HttpStatusCode.OK, emptyList<SyncAck>())
            if (envelopes.any { !it.isValid }) return@post call.respond(HttpStatusCode.BadRequest)

            val acks = db.appendSyncEvents(userId, envelopes)

            // Broadcast AFTER commit; {seq, event} to the user's other sessions.
            val byEventId = envelopes.associateBy { it.eventId }
            for (ack in acks) {
                val envelope = byEventId[ack.eventId] ?: continue
                hub.broadcast(
                    userId,
                    except = null,
                    message = syncJson.encodeToString(
                        SyncEventOut.serializer(),
                        SyncEventOut(ack.seq, envelope)
                    )
                )
            }

            call.respond(HttpStatusCode.OK, acks)
        }

        /**
         * Catch-up: all rows with seq > since, ascending. The latest
         * checkpoint rides along when since == 0 or the checkpoint is newer
         * than since (a fresh device boots with since=0).
         */
        get("/events") {
            val userId = call.authenticatedUserId(db)
                ?: return@get call.respond(HttpStatusCode.Unauthorized)
            val since = call.request.queryParameters["since"]?.toLongOrNull() ?: 0L
            var replacedSeq = db.replacedSeq(userId)
            var events: List<SyncEventOut>
            var checkpoint: StoredCheckpoint?
            while (true) {
                events = db.syncEventsSince(userId, since)
                    .mapNotNull { stored -> stored.toEnvelope()?.let { SyncEventOut(stored.seq, it) } }
                checkpoint = db.latestCheckpoint(userId)
                // An override in between would mix old and new: read again.
                val after = db.replacedSeq(userId)
                if (after == replacedSeq) break
                replacedSeq = after
            }
            val includeCheckpoint = since == 0L || (checkpoint != null && checkpoint.seq > since)
            call.respond(
                SyncCatchUp(
                    events = events,
                    checkpoint = if (includeCheckpoint) checkpoint?.toOut() else null,
                    replacedSeq = replacedSeq
                )
            )
        }

        /** Store/overwrite the single checkpoint row; 204, or 409 when it predates an override. */
        put("/checkpoint") {
            val userId = call.authenticatedUserId(db)
                ?: return@put call.respond(HttpStatusCode.Unauthorized)
            val put = try {
                call.receive<CheckpointPut>()
            } catch (_: Exception) {
                return@put call.respond(HttpStatusCode.BadRequest)
            }
            val stored = db.putCheckpoint(
                userId, put.seq, syncJson.encodeToString(JsonObject.serializer(), put.stateJson)
            )
            call.respond(if (stored) HttpStatusCode.NoContent else HttpStatusCode.Conflict)
        }

        /**
         * Full override: wipes the account's progress and stores this state
         * in its place; 200 {seq}. The user's connected sessions get a {head}
         * frame, which makes them catch up and find the override.
         */
        put("/state") {
            val userId = call.authenticatedUserId(db)
                ?: return@put call.respond(HttpStatusCode.Unauthorized)
            val put = try {
                call.receive<StatePut>()
            } catch (_: Exception) {
                return@put call.respond(HttpStatusCode.BadRequest)
            }
            val seq = db.replaceState(userId, syncJson.encodeToString(JsonObject.serializer(), put.stateJson))
            hub.broadcast(userId, except = null, message = syncJson.encodeToString(SyncHead.serializer(), SyncHead(seq)))
            call.respond(StateReplaced(seq))
        }

        /**
         * Live fan-out. Auth at connect: `?token=<session token>` (see header
         * comment). Client→server messages are the same envelopes as POST
         * /sync/events — same sequencer, same idempotency — acked to the
         * sender as {eventId, seq} and broadcast to every OTHER session of
         * the user as {seq, event}. A new session is greeted with {head}.
         */
        webSocket("/ws") {
            val userId = call.request.queryParameters["token"]?.let { db.sessionUserId(it) }
            if (userId == null) {
                close(CloseReason(CloseReason.Codes.VIOLATED_POLICY, "unauthorized"))
                return@webSocket
            }

            hub.join(userId, this)
            try {
                // After joining: anything up to this seq may have been stored
                // while the client was connecting, anything later is broadcast.
                send(Frame.Text(syncJson.encodeToString(SyncHead.serializer(), SyncHead(db.headSeq(userId)))))
                for (frame in incoming) {
                    if (frame !is Frame.Text) continue
                    val envelope = runCatching {
                        syncJson.decodeFromString(SyncEnvelope.serializer(), frame.readText())
                    }.getOrNull()
                    // Malformed frames are dropped (no ack): the sender can
                    // always fall back to POST /sync/events for real errors.
                    if (envelope == null || !envelope.isValid) continue

                    val acks = db.appendSyncEvents(userId, listOf(envelope))
                    for (ack in acks) {
                        // Ack the SENDER first, then fan out to the others.
                        send(Frame.Text(syncJson.encodeToString(SyncAck.serializer(), ack)))
                        hub.broadcast(
                            userId,
                            except = this,
                            message = syncJson.encodeToString(
                                SyncEventOut.serializer(),
                                SyncEventOut(ack.seq, envelope)
                            )
                        )
                    }
                }
            } finally {
                hub.leave(userId, this)
            }
        }
    }
}
