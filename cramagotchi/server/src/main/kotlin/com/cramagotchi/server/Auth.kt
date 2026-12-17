package com.cramagotchi.server

import io.ktor.http.HttpStatusCode
import io.ktor.server.application.ApplicationCall
import io.ktor.server.plugins.ratelimit.RateLimitName
import io.ktor.server.plugins.ratelimit.rateLimit
import io.ktor.server.request.receive
import io.ktor.server.response.respond
import io.ktor.server.routing.Route
import io.ktor.server.routing.post
import kotlinx.serialization.Serializable

/**
 * Accounts API (phase 3, docs/PHASE3-ACCOUNTS-SYNC.md): register, login,
 * logout — bearer-token sessions, argon2id password hashes. Plaintext
 * passwords are validated, hashed, verified, and never stored or logged.
 */

/** Body of POST /auth/register and POST /auth/login. */
@Serializable
data class Credentials(val username: String, val password: String)

/** Success response of both /auth/register and /auth/login. */
@Serializable
data class Authenticated(val token: String, val userId: String, val username: String)

object Username {
    const val MIN_LENGTH = 3
    const val MAX_LENGTH = 32
    val CHARSET = Regex("^[A-Za-z0-9_-]+$")

    fun isValid(username: String): Boolean =
        username.length in MIN_LENGTH..MAX_LENGTH && CHARSET.matches(username)
}

object Password {
    const val MIN_LENGTH = 8

    fun isValid(password: String): Boolean = password.length >= MIN_LENGTH
}

/** The session token from an `Authorization: Bearer <token>` header. */
internal fun ApplicationCall.bearerToken(): String? {
    val header = request.headers["Authorization"] ?: return null
    if (!header.startsWith("Bearer ", ignoreCase = true)) return null
    val token = header.substring(7).trim()
    return token.ifEmpty { null }
}

internal val LOGIN_LIMIT = RateLimitName("login")
internal val SIGN_UP_LIMIT = RateLimitName("sign-up")

/**
 * Who a request counts against. Behind a reverse proxy that is the address in
 * [proxyHeader]; its last entry, because earlier ones can be sent by the client.
 */
internal fun ApplicationCall.clientAddress(proxyHeader: String?): String =
    proxyHeader?.let { request.headers[it] }?.substringAfterLast(',')?.trim()?.ifEmpty { null }
        ?: request.local.remoteAddress

fun Route.authRoutes(db: Db) {
    /** Register: validate, hash (argon2id, fresh salt), store, mint a session. */
    rateLimit(SIGN_UP_LIMIT) {
        post("/auth/register") {
            val credentials = try {
                call.receive<Credentials>()
            } catch (_: Exception) {
                return@post call.respond(HttpStatusCode.BadRequest)
            }
            if (!Username.isValid(credentials.username) || !Password.isValid(credentials.password)) {
                return@post call.respond(HttpStatusCode.BadRequest)
            }
            val user = db.registerUser(credentials.username, Argon2id.hash(credentials.password))
                ?: return@post call.respond(HttpStatusCode.Conflict) // taken, case-insensitively
            val token = db.createSession(user.id)
            call.respond(HttpStatusCode.Created, Authenticated(token, user.id.toString(), user.username))
        }
    }

    /** Login: constant-time argon2id verify; 401 for wrong password AND unknown user. */
    rateLimit(LOGIN_LIMIT) {
        post("/auth/login") {
            val credentials = try {
                call.receive<Credentials>()
            } catch (_: Exception) {
                return@post call.respond(HttpStatusCode.BadRequest)
            }
            val user = db.findUser(credentials.username)
            // A user row always carries a well-formed argon2id encoding; verify is
            // constant-time. Unknown user → same 401 as a wrong password.
            val ok = user != null && Argon2id.verify(credentials.password, user.passwordHash)
            if (!ok || user == null) return@post call.respond(HttpStatusCode.Unauthorized)
            val token = db.createSession(user.id)
            call.respond(Authenticated(token, user.id.toString(), user.username))
        }
    }

    /** Logout: bearer-token session auth; revokes the session, 204. */
    post("/auth/logout") {
        val token = call.bearerToken() ?: return@post call.respond(HttpStatusCode.Unauthorized)
        if (db.revokeSession(token)) call.respond(HttpStatusCode.NoContent)
        else call.respond(HttpStatusCode.Unauthorized)
    }
}
