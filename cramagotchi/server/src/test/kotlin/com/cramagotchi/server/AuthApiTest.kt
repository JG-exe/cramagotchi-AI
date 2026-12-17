package com.cramagotchi.server

import io.ktor.client.HttpClient
import io.ktor.client.request.header
import io.ktor.client.request.post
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
import java.sql.DriverManager
import java.util.UUID
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotEquals
import kotlin.test.assertTrue

/**
 * Integration tests for accounts (phase 3, docs/PHASE3-ACCOUNTS-SYNC.md).
 *
 * Contract:
 *  - `POST /auth/register` {username, password} → 201 {token, userId, username};
 *    400 on invalid username/password; 409 on a taken username, case-insensitively.
 *  - `POST /auth/login` → 200 {token, userId, username}; 401 for a wrong
 *    password AND an unknown username (no enumeration).
 *  - `POST /auth/logout` (auth: `Authorization: Bearer <token>`) → 204 and
 *    revokes the session; any later use of that token fails with 401.
 *  - Passwords are stored ONLY as a salted argon2id encoding — never plaintext.
 *  - Sessions are per-user: two accounts hold two independent tokens.
 */
class AuthApiTest {

    private val json = Json { encodeDefaults = true; ignoreUnknownKeys = true }

    /** Fresh in-memory DB per test app: no cross-test bleed. Same pattern as PlayersApiTest. */
    private fun withApp(block: suspend (jdbcUrl: String, client: HttpClient) -> Unit): Unit {
        val jdbcUrl = "jdbc:h2:mem:${UUID.randomUUID()};MODE=PostgreSQL;DB_CLOSE_DELAY=-1"
        testApplication {
            application {
                module(jdbcUrl)
            }
            block(jdbcUrl, createClient { })
        }
    }

    private suspend fun register(
        client: HttpClient,
        username: String = "alice",
        password: String = "correct horse battery"
    ): HttpResponse = client.post("/auth/register") {
        contentType(ContentType.Application.Json)
        setBody("""{"username":"$username","password":"$password"}""")
    }

    /** Register and assert success; returns (token, userId, username). */
    private suspend fun registerOk(
        client: HttpClient,
        username: String = "alice",
        password: String = "correct horse battery"
    ): Triple<String, String, String> {
        val response = register(client, username, password)
        assertEquals(HttpStatusCode.Created, response.status)
        return parseAuth(response)
    }

    private suspend fun login(
        client: HttpClient,
        username: String = "alice",
        password: String = "correct horse battery"
    ): HttpResponse = client.post("/auth/login") {
        contentType(ContentType.Application.Json)
        setBody("""{"username":"$username","password":"$password"}""")
    }

    private suspend fun logout(client: HttpClient, token: String): HttpResponse =
        client.post("/auth/logout") { header("Authorization", "Bearer $token") }

    private suspend fun parseAuth(response: HttpResponse): Triple<String, String, String> {
        val body: JsonObject = json.parseToJsonElement(response.bodyAsText()).jsonObject
        return Triple(
            body["token"]!!.jsonPrimitive.content,
            body["userId"]!!.jsonPrimitive.content,
            body["username"]!!.jsonPrimitive.content
        )
    }

    // ── happy round-trip ─────────────────────────────────────

    @Test
    fun testRegisterLoginLogoutRoundTrip() = withApp { _, client ->
        val (regToken, userId, username) = registerOk(client, "alice", "hunter2hunter2")
        assertEquals("alice", username)
        assertTrue(regToken.isNotBlank())
        assertTrue(userId.isNotBlank())

        // Login with the same credentials issues a working session.
        val loginResponse = login(client, "alice", "hunter2hunter2")
        assertEquals(HttpStatusCode.OK, loginResponse.status)
        val (loginToken, loginUserId, loginUsername) = parseAuth(loginResponse)
        assertEquals(userId, loginUserId)
        assertEquals("alice", loginUsername)
        assertTrue(loginToken.isNotBlank())

        // Logout with a Bearer token succeeds…
        assertEquals(HttpStatusCode.NoContent, logout(client, regToken).status)

        // …and the revoked token is rejected afterwards.
        assertEquals(HttpStatusCode.Unauthorized, logout(client, regToken).status)
    }

    // ── registration validation & conflicts ──────────────────

    @Test
    fun testDuplicateUsernameIsCaseInsensitiveConflict() = withApp { _, client ->
        assertEquals(HttpStatusCode.Created, register(client, "Alice").status)
        assertEquals(HttpStatusCode.Conflict, register(client, "alice").status)
        assertEquals(HttpStatusCode.Conflict, register(client, "ALICE").status)
    }

    @Test
    fun testInvalidUsernameIsBadRequest() = withApp { _, client ->
        // Too short.
        assertEquals(HttpStatusCode.BadRequest, register(client, "ab").status)
        // Too long (> 32).
        assertEquals(HttpStatusCode.BadRequest, register(client, "a".repeat(33)).status)
        // Bad charset: space, punctuation, emoji.
        assertEquals(HttpStatusCode.BadRequest, register(client, "bad name").status)
        assertEquals(HttpStatusCode.BadRequest, register(client, "bad-name!!").status)
        assertEquals(HttpStatusCode.BadRequest, register(client, "bad😀name").status)
    }

    @Test
    fun testTooShortPasswordIsBadRequest() = withApp { _, client ->
        assertEquals(HttpStatusCode.BadRequest, register(client, "alice", "short").status)
        assertEquals(HttpStatusCode.BadRequest, register(client, "alice", "1234567").status)
        // Empty password is invalid too.
        val response = client.post("/auth/register") {
            contentType(ContentType.Application.Json)
            setBody("""{"username":"alice","password":""}""")
        }
        assertEquals(HttpStatusCode.BadRequest, response.status)
    }

    @Test
    fun testMalformedRegisterBodyIsBadRequest() = withApp { _, client ->
        val response = client.post("/auth/register") {
            contentType(ContentType.Application.Json)
            setBody("this is not json")
        }
        assertEquals(HttpStatusCode.BadRequest, response.status)
    }

    // ── login failures: no enumeration ───────────────────────

    @Test
    fun testWrongPasswordIsUnauthorized() = withApp { _, client ->
        registerOk(client, "alice", "hunter2hunter2")
        assertEquals(HttpStatusCode.Unauthorized, login(client, "alice", "wrong-password").status)
    }

    @Test
    fun testUnknownUsernameIsUnauthorizedSameAsWrongPassword() = withApp { _, client ->
        val unknown = login(client, "nobody-here", "whatever-password")
        assertEquals(HttpStatusCode.Unauthorized, unknown.status)
        // Same status for wrong password vs unknown user: no enumeration.
        registerOk(client, "alice", "hunter2hunter2")
        val wrongPassword = login(client, "alice", "wrong-password")
        assertEquals(unknown.status, wrongPassword.status)
    }

    // ── stored credentials: argon2id, never plaintext ────────

    @Test
    fun testStoredPasswordHashIsArgon2idAndNeverPlaintext() = withApp { jdbcUrl, client ->
        val password = "super-secret-password"
        registerOk(client, "alice", password)

        DriverManager.getConnection(jdbcUrl).use { conn ->
            conn.prepareStatement("SELECT password_hash FROM users WHERE username = ?").use { ps ->
                ps.setString(1, "alice")
                ps.executeQuery().use { rs ->
                    assertTrue(rs.next(), "user row must exist")
                    val hash = rs.getString("password_hash")
                    assertTrue(
                        hash.startsWith("\$argon2id\$"),
                        "password_hash must be a salted argon2id PHC encoding, was: $hash"
                    )
                    assertFalse(hash.contains(password), "password_hash must not contain the plaintext")
                    // Salted: two encodings of the same password would differ;
                    // at minimum the salt field must be present and non-trivial.
                    assertTrue(hash.length > 60, "argon2id encoding must carry params + salt + hash")
                }
            }
        }
    }

    @Test
    fun testTwoUsersGetDistinctSalts() = withApp { jdbcUrl, client ->
        registerOk(client, "alice", "same-password-1")
        registerOk(client, "bob", "same-password-1")

        DriverManager.getConnection(jdbcUrl).use { conn ->
            conn.prepareStatement("SELECT password_hash FROM users ORDER BY username_lower").use { ps ->
                ps.executeQuery().use { rs ->
                    assertTrue(rs.next())
                    val hashA = rs.getString("password_hash")
                    assertTrue(rs.next())
                    val hashB = rs.getString("password_hash")
                    assertNotEquals(hashA, hashB, "same password must yield distinct salts")
                }
            }
        }
    }

    // ── sessions are per-user, independent ───────────────────

    @Test
    fun testTwoRegistrationsYieldTwoIndependentTokens() = withApp { _, client ->
        val (tokenA, userIdA, _) = registerOk(client, "alice")
        val (tokenB, userIdB, _) = registerOk(client, "bob")

        assertNotEquals(tokenA, tokenB)
        assertNotEquals(userIdA, userIdB)

        // Revoking A's session leaves B's untouched.
        assertEquals(HttpStatusCode.NoContent, logout(client, tokenA).status)
        assertEquals(HttpStatusCode.Unauthorized, logout(client, tokenA).status)
        assertEquals(HttpStatusCode.NoContent, logout(client, tokenB).status)
    }

    @Test
    fun testLoginIssuesFreshTokenAfterOldOneRevoked() = withApp { _, client ->
        registerOk(client, "alice", "hunter2hunter2")
        val (firstToken, _, _) = parseAuth(login(client, "alice", "hunter2hunter2"))
        assertEquals(HttpStatusCode.NoContent, logout(client, firstToken).status)
        assertEquals(HttpStatusCode.Unauthorized, logout(client, firstToken).status)

        // Logging in again mints a new, working session.
        val (secondToken, _, _) = parseAuth(login(client, "alice", "hunter2hunter2"))
        assertNotEquals(firstToken, secondToken)
        assertEquals(HttpStatusCode.NoContent, logout(client, secondToken).status)
    }

    // ── logout auth mechanics ────────────────────────────────

    @Test
    fun testLogoutWithoutTokenIsUnauthorized() = withApp { _, client ->
        val response = client.post("/auth/logout")
        assertEquals(HttpStatusCode.Unauthorized, response.status)
    }

    @Test
    fun testLogoutWithGarbageTokenIsUnauthorized() = withApp { _, client ->
        assertEquals(HttpStatusCode.Unauthorized, logout(client, "not-a-real-token").status)
    }

    @Test
    fun testLogoutWithNonBearerAuthorizationIsUnauthorized() = withApp { _, client ->
        val (token, _, _) = registerOk(client, "alice")
        val response = client.post("/auth/logout") { header("Authorization", "Basic $token") }
        assertEquals(HttpStatusCode.Unauthorized, response.status)
    }
}
