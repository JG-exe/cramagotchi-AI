package com.cramagotchi.server

import java.io.File

/** A new SQLite file per call: the engine production runs on, no cross-test bleed. */
fun freshDatabaseUrl(): String {
    val directory = kotlin.io.path.createTempDirectory("cramagotchi-test").toFile()
    val file = File(directory, "test.db")
    Runtime.getRuntime().addShutdownHook(Thread { directory.deleteRecursively() })
    return "jdbc:sqlite:${file.absolutePath}"
}
