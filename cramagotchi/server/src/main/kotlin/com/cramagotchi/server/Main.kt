package com.cramagotchi.server

import io.ktor.server.cio.CIO
import io.ktor.server.engine.embeddedServer

/** Personal-server entry point: PORT env var, default 8080. */
fun main() {
    val port = System.getenv("PORT")?.toIntOrNull() ?: 8080
    embeddedServer(CIO, port = port) { module() }.start(wait = true)
}
