package com.cramagotchi.server

import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.put
import java.util.UUID
import java.util.concurrent.Callable
import java.util.concurrent.Executors
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue

/**
 * What SQLite does differently from a database server: the data is a file
 * that must outlive the process, one writer at a time, and foreign keys that
 * are off unless every connection turns them on.
 */
class SqliteTest {

    private fun open(url: String = freshDatabaseUrl()) = Db(url).apply { init() }

    private fun event(id: String = UUID.randomUUID().toString()) =
        SyncEnvelope(eventId = id, type = "TaskDeleted", payload = buildJsonObject { put("taskId", "t") }, clientTs = 1)

    /** Run [count] jobs at once and return their results; any failure throws. */
    private fun <T> together(count: Int, job: (Int) -> T): List<T> {
        val pool = Executors.newFixedThreadPool(count)
        try {
            return pool.invokeAll(List(count) { i -> Callable { job(i) } }).map { it.get() }
        } finally {
            pool.shutdownNow()
        }
    }

    @Test
    fun testEverythingSurvivesAServerRestart() {
        val url = freshDatabaseUrl()
        val before = open(url)
        val user = assertNotNull(before.registerUser("alice", "hash"))
        val token = before.createSession(user.id)
        before.appendSyncEvents(user.id, listOf(event()))
        before.putCheckpoint(user.id, 1, """{"a":1}""")
        val (code, _) = before.createPlayer()

        val after = open(url)

        assertEquals(user, after.findUser("ALICE"))
        assertEquals(user.id, after.sessionUserId(token))
        assertEquals(1, after.headSeq(user.id))
        assertEquals(StoredCheckpoint(1, """{"a":1}"""), after.latestCheckpoint(user.id))
        assertTrue(after.playerExists(code))
    }

    @Test
    fun testParallelDevicesOfOneUserGetGaplessSeqs() {
        val db = open()
        val user = db.registerUser("alice", "hash")!!

        val acks = together(12) { List(5) { db.appendSyncEvents(user.id, listOf(event())).single().seq } }

        assertEquals((1L..60L).toList(), acks.flatten().sorted())
    }

    @Test
    fun testParallelUsersNeverSeeALockedDatabase() {
        val db = open()
        val users = List(12) { db.registerUser("user-$it", "hash")!! }

        together(12) { i ->
            repeat(5) { n ->
                db.appendSyncEvents(users[i].id, listOf(event()))
                db.putCheckpoint(users[i].id, n + 1L, "{}")
                db.syncEventsSince(users[i].id, 0)
            }
        }

        for (user in users) assertEquals(5, db.headSeq(user.id))
    }

    @Test
    fun testOnlyOneOfSeveralSimultaneousSignUpsGetsTheName() {
        val db = open()

        val winners = together(8) { db.registerUser("alice", "hash-$it") }.filterNotNull()

        assertEquals(1, winners.size)
    }

    @Test
    fun testTakenUsernameAndRepeatedEventAreNotErrors() {
        val db = open()
        val user = db.registerUser("alice", "hash")!!
        val same = event()

        assertNull(db.registerUser("Alice", "other"))
        assertEquals(db.appendSyncEvents(user.id, listOf(same)), db.appendSyncEvents(user.id, listOf(same)))
        assertEquals(1, db.headSeq(user.id))
    }

    @Test
    fun testForeignKeysAreEnforced() {
        val db = open()
        val (owner, _) = db.createPlayer()

        assertFalse(db.addFriendLink(owner, "ZZZZZZZ"), "a link to an unknown player must be refused")
    }
}
