package com.cramagotchi.server

import io.ktor.client.HttpClient
import io.ktor.client.request.get
import io.ktor.client.request.header
import io.ktor.client.request.post
import io.ktor.client.request.setBody
import io.ktor.client.statement.HttpResponse
import io.ktor.http.ContentType
import io.ktor.http.HttpStatusCode
import io.ktor.http.contentType
import io.ktor.server.testing.testApplication
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
import kotlin.test.assertNotNull

/**
 * Password guessing and mass sign-ups are capped per client address: 10
 * logins a minute, 20 sign-ups an hour. Behind a reverse proxy every request
 * comes from the proxy, so the real address is read from a header, but only
 * from the one the operator names: anybody can send a header.
 */
class RateLimitTest {

    private companion object {
        const val LOGINS = 10
        const val SIGN_UPS = 20
        const val PROXY_HEADER = "CF-Connecting-IP"
    }

    private fun withApp(proxyHeader: String? = PROXY_HEADER, block: suspend (HttpClient) -> Unit) = testApplication {
        application { module(freshDatabaseUrl(), clientIpHeader = proxyHeader) }
        block(createClient { })
    }

    /** Unknown user / invalid name: refused cheaply, and still an attempt. */
    private suspend fun attempt(client: HttpClient, path: String, from: String = "203.0.113.1"): HttpResponse =
        client.post(path) {
            header(PROXY_HEADER, from)
            contentType(ContentType.Application.Json)
            setBody("""{"username":"x","password":"wrong"}""")
        }

    @Test
    fun testLoginGuessingIsCutOff() = withApp { client ->
        repeat(LOGINS) { assertEquals(HttpStatusCode.Unauthorized, attempt(client, "/auth/login").status) }

        val refused = attempt(client, "/auth/login")

        assertEquals(HttpStatusCode.TooManyRequests, refused.status)
        assertNotNull(refused.headers["Retry-After"])
    }

    @Test
    fun testMassSignUpIsCutOff() = withApp { client ->
        repeat(SIGN_UPS) { assertEquals(HttpStatusCode.BadRequest, attempt(client, "/auth/register").status) }

        assertEquals(HttpStatusCode.TooManyRequests, attempt(client, "/auth/register").status)
    }

    @Test
    fun testOneClientCannotLockOutAnother() = withApp { client ->
        repeat(LOGINS + 1) { attempt(client, "/auth/login", from = "203.0.113.1") }

        assertEquals(HttpStatusCode.Unauthorized, attempt(client, "/auth/login", from = "203.0.113.2").status)
    }

    @Test
    fun testAnUnconfiguredHeaderCannotDodgeTheLimit() = withApp(proxyHeader = null) { client ->
        repeat(LOGINS) { attempt(client, "/auth/login", from = "203.0.113.$it") }

        assertEquals(HttpStatusCode.TooManyRequests, attempt(client, "/auth/login", from = "203.0.113.99").status)
    }

    @Test
    fun testSyncAndLogoutAreNotLimited() = withApp { client ->
        repeat(LOGINS + 1) { attempt(client, "/auth/login") }

        repeat(SIGN_UPS * 2) {
            assertNotEquals(HttpStatusCode.TooManyRequests, client.get("/sync/events?since=0").status)
            assertNotEquals(HttpStatusCode.TooManyRequests, client.post("/auth/logout").status)
        }
    }
}
