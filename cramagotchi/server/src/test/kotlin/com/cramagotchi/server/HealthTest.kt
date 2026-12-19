package com.cramagotchi.server

import io.ktor.client.request.get
import io.ktor.client.request.header
import io.ktor.client.statement.bodyAsText
import io.ktor.http.HttpStatusCode
import io.ktor.server.testing.testApplication
import kotlinx.serialization.json.Json
import kotlin.test.Test
import kotlin.test.assertEquals

/**
 * GET /health: how the apps tell this server from a host or proxy that
 * still answers while the server is down.
 */
class HealthTest {

    @Test
    fun testHealthIdentifiesTheServerWithoutSigningIn() = testApplication {
        application { module(freshDatabaseUrl()) }

        val response = client.get("/health")

        assertEquals(HttpStatusCode.OK, response.status)
        assertEquals(
            Json.parseToJsonElement("""{"status":"ok"}"""),
            Json.parseToJsonElement(response.bodyAsText())
        )
    }

    @Test
    fun testTheLiveAppMayReadHealth() = testApplication {
        application { module(freshDatabaseUrl()) }
        val origin = "https://cramagotchi-pages.arch-box.net"

        val response = client.get("/health") { header("Origin", origin) }

        assertEquals(HttpStatusCode.OK, response.status)
        assertEquals(origin, response.headers["Access-Control-Allow-Origin"])
    }
}
