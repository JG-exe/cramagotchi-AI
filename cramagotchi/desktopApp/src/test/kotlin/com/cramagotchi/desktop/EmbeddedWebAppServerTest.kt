package com.cramagotchi.desktop

import java.net.HttpURLConnection
import java.net.URI
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals

/**
 * localStorage, and with it the whole save, belongs to an origin, and the
 * port is part of the origin. A new port per launch means an empty save.
 */
class EmbeddedWebAppServerTest {

    private fun statusOf(server: EmbeddedWebAppServer): Int =
        (URI("http://127.0.0.1:${server.port}/").toURL().openConnection() as HttpURLConnection).responseCode

    @Test
    fun testOriginIsTheSameAfterARestart() {
        val first = EmbeddedWebAppServer.start().let { server -> server.port.also { server.stop() } }
        val second = EmbeddedWebAppServer.start().let { server -> server.port.also { server.stop() } }

        assertEquals(first, second)
    }

    /** The JavaFX WebView cannot read WOFF2, so the app ships its font as TTF. */
    @Test
    fun testServesTheFontInAFormatTheWebViewReads() {
        val server = EmbeddedWebAppServer.start()
        try {
            val root = "http://127.0.0.1:${server.port}/"
            val css = Regex("styles-[A-Z0-9]+\\.css").find(URI(root).toURL().readText())!!.value
            val fonts = Regex("""url\(["']?([^)"']+\.ttf)["']?\)""").findAll(URI(root + css).toURL().readText())
                .map { it.groupValues[1].removePrefix("./") }.toList()

            assertEquals(4, fonts.size) // weights 400, 500, 600 and 700
            for (font in fonts) {
                val response = URI(root + font).toURL().openConnection() as HttpURLConnection
                assertEquals(200, response.responseCode)
                assertEquals("font/ttf", response.contentType)
            }
        } finally {
            server.stop()
        }
    }

    /** Another program on the port must not keep the app from opening. */
    @Test
    fun testStillStartsWhenThePortIsTaken() {
        val holder = EmbeddedWebAppServer.start()
        try {
            val second = EmbeddedWebAppServer.start()
            try {
                assertNotEquals(holder.port, second.port)
                assertEquals(200, statusOf(second))
            } finally {
                second.stop()
            }
        } finally {
            holder.stop()
        }
    }
}
