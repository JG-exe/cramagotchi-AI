package com.cramagotchi.server

import io.ktor.serialization.kotlinx.json.json
import io.ktor.server.application.Application
import io.ktor.server.application.install
import io.ktor.server.plugins.contentnegotiation.ContentNegotiation
import io.ktor.server.routing.get
import io.ktor.server.routing.post
import io.ktor.server.routing.put
import io.ktor.server.routing.routing
import kotlinx.serialization.json.Json

const val DEVICE_TOKEN_HEADER = "X-Device-Token"

/**
 * The dumb snapshot backend (docs/PHASE2-BACKEND.md): four endpoints, no
 * accounts, no game logic. The friend code is the identity; the device token
 * only guards writes.
 */
fun Application.module(
    jdbcUrl: String = System.getenv("JDBC_URL")
        ?: "jdbc:h2:mem:cramagotchi;MODE=PostgreSQL;DB_CLOSE_DELAY=-1",
    dbUser: String = System.getenv("DB_USER") ?: "",
    dbPassword: String = System.getenv("DB_PASSWORD") ?: ""
) {
    val db = Db(jdbcUrl, dbUser, dbPassword)
    db.init()

    install(ContentNegotiation) {
        json(Json { encodeDefaults = true; ignoreUnknownKeys = true })
    }

    routing {
        /** Register: mints + returns a friend code and a private device token. */
        post("/players") {
            TODO("Phase 2 implementation (review-gated)")
        }

        /** Upload a snapshot. Auth: the player's device token. */
        put("/players/{code}") {
            TODO("Phase 2 implementation (review-gated)")
        }

        /** Read a snapshot. No auth: knowing the code is the grant. */
        get("/players/{code}") {
            TODO("Phase 2 implementation (review-gated)")
        }

        /** Add a one-way friend link. Auth: the owner's device token. */
        put("/players/{code}/friends") {
            TODO("Phase 2 implementation (review-gated)")
        }
    }
}
