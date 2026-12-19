package com.cramagotchi.server

import com.cramagotchi.model.CollectedMonster
import com.cramagotchi.sync.FriendCode
import com.cramagotchi.sync.PlayerSnapshot
import io.ktor.http.HttpHeaders
import io.ktor.http.HttpMethod
import io.ktor.http.HttpStatusCode
import io.ktor.serialization.kotlinx.json.json
import io.ktor.server.application.Application
import io.ktor.server.application.call
import io.ktor.server.application.install
import io.ktor.server.plugins.contentnegotiation.ContentNegotiation
import io.ktor.server.plugins.cors.routing.CORS
import io.ktor.server.plugins.ratelimit.RateLimit
import io.ktor.server.websocket.WebSockets
import io.ktor.server.request.header
import io.ktor.server.request.receive
import io.ktor.server.request.receiveText
import io.ktor.server.response.respond
import io.ktor.server.routing.get
import io.ktor.server.routing.post
import io.ktor.server.routing.put
import io.ktor.server.routing.routing
import kotlinx.serialization.Serializable
import kotlinx.serialization.builtins.ListSerializer
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.minutes
import kotlin.time.Duration.Companion.seconds

const val DEVICE_TOKEN_HEADER = "X-Device-Token"

/** The live web app and the Android shell's fixed WebViewAssetLoader origin. */
private val APP_ORIGINS = setOf(
    "https://cramagotchi-pages.arch-box.net",
    "https://appassets.androidplatform.net"
)

/** Loopback on any port: `ng serve`, and the desktop shell (which may fall back to a random port). */
private val LOOPBACK_ORIGIN = Regex("^http://(localhost|127\\.0\\.0\\.1)(:\\d+)?$")

private val json = Json { encodeDefaults = true; ignoreUnknownKeys = true }

/** Registration response: the public identity + the private write guard. */
@Serializable
data class RegisteredPlayer(val code: String, val deviceToken: String)

/** Body of PUT /players/{code}/friends. */
@Serializable
data class AddFriendRequest(val code: String)

/**
 * The dumb snapshot backend (docs/PHASE2-BACKEND.md): four endpoints, no
 * accounts, no game logic. The friend code is the identity; the device token
 * only guards writes.
 */
fun Application.module(
    jdbcUrl: String = "jdbc:sqlite:" + (System.getenv("DB_PATH") ?: "cramagotchi.db"),
    /** Header the reverse proxy puts the real client address in; null = none. */
    clientIpHeader: String? = System.getenv("CLIENT_IP_HEADER")
) {
    val db = Db(jdbcUrl)
    db.init()

    install(ContentNegotiation) {
        json(json)
    }
    // Every app shell is served from another origin than this API. Auth travels
    // in headers, never cookies, so credentials stay disabled.
    install(CORS) {
        allowOrigins { it in APP_ORIGINS || LOOPBACK_ORIGIN.matches(it) }
        allowMethod(HttpMethod.Put)
        allowHeader(HttpHeaders.Authorization)
        allowHeader(HttpHeaders.ContentType)
        allowHeader(DEVICE_TOKEN_HEADER)
        allowNonSimpleContentTypes = true
    }
    // Live sync fan-out (docs/PHASE3-ACCOUNTS-SYNC.md). Pings keep quiet
    // sessions alive through proxies, which drop idle connections.
    install(WebSockets) {
        pingPeriodMillis = 30.seconds.inWholeMilliseconds
        timeoutMillis = 30.seconds.inWholeMilliseconds
    }
    install(RateLimit) {
        register(LOGIN_LIMIT) {
            rateLimiter(limit = 10, refillPeriod = 1.minutes)
            requestKey { it.clientAddress(clientIpHeader) }
        }
        register(SIGN_UP_LIMIT) {
            rateLimiter(limit = 20, refillPeriod = 1.hours)
            requestKey { it.clientAddress(clientIpHeader) }
        }
    }

    val syncHub = SyncHub()

    routing {
        /** Lets the apps tell this server from a host that answers in its place. */
        get("/health") { call.respond(mapOf("status" to "ok")) }

        authRoutes(db)
        syncRoutes(db, syncHub)

        /** Register: mints + returns a friend code and a private device token. */
        post("/players") {
            val (code, token) = db.createPlayer()
            call.respond(HttpStatusCode.Created, RegisteredPlayer(code, token))
        }

        /** Upload a snapshot. Auth: the player's device token. */
        put("/players/{code}") {
            val code = call.parameters["code"] ?: return@put call.respond(HttpStatusCode.BadRequest)
            if (!db.playerExists(code)) return@put call.respond(HttpStatusCode.NotFound)
            val token = call.request.header(DEVICE_TOKEN_HEADER)
                ?: return@put call.respond(HttpStatusCode.Unauthorized)
            if (!db.tokenMatches(code, token)) return@put call.respond(HttpStatusCode.Unauthorized)

            val snapshot = try {
                call.receive<PlayerSnapshot>()
            } catch (_: Exception) {
                return@put call.respond(HttpStatusCode.BadRequest)
            }
            val row = PlayerSnapshotRow(
                code = code,
                displayName = snapshot.displayName,
                currentStage = snapshot.currentStage,
                currentHue = snapshot.currentHue,
                collectionJson = json.encodeToString(
                    ListSerializer(CollectedMonster.serializer()), snapshot.collection
                ),
                updatedAt = snapshot.updatedAt
            )
            if (db.putSnapshot(code, row)) call.respond(HttpStatusCode.NoContent)
            else call.respond(HttpStatusCode.NotFound)
        }

        /** Read a snapshot. No auth: knowing the code is the grant. */
        get("/players/{code}") {
            val code = call.parameters["code"] ?: return@get call.respond(HttpStatusCode.BadRequest)
            val row = db.getSnapshot(code) ?: return@get call.respond(HttpStatusCode.NotFound)
            call.respond(
                PlayerSnapshot(
                    code = row.code,
                    displayName = row.displayName,
                    currentStage = row.currentStage,
                    currentHue = row.currentHue,
                    collection = runCatching {
                        json.decodeFromString(
                            ListSerializer(CollectedMonster.serializer()), row.collectionJson
                        )
                    }.getOrDefault(emptyList()),
                    updatedAt = row.updatedAt
                )
            )
        }

        /** Add a one-way friend link. Auth: the owner's device token. */
        put("/players/{code}/friends") {
            val owner = call.parameters["code"] ?: return@put call.respond(HttpStatusCode.BadRequest)
            if (!db.playerExists(owner)) return@put call.respond(HttpStatusCode.NotFound)
            val token = call.request.header(DEVICE_TOKEN_HEADER)
                ?: return@put call.respond(HttpStatusCode.Unauthorized)
            if (!db.tokenMatches(owner, token)) return@put call.respond(HttpStatusCode.Unauthorized)

            val friend = try {
                call.receive<AddFriendRequest>().code
            } catch (_: Exception) {
                return@put call.respond(HttpStatusCode.BadRequest)
            }
            if (!FriendCode.isValid(friend)) return@put call.respond(HttpStatusCode.BadRequest)
            if (!db.playerExists(friend)) return@put call.respond(HttpStatusCode.NotFound)

            if (db.addFriendLink(owner, friend)) call.respond(HttpStatusCode.OK)
            else call.respond(HttpStatusCode.NotFound)
        }
    }
}
