plugins {
    kotlin("jvm")
    kotlin("plugin.serialization")
    application
}

kotlin {
    jvmToolchain(21)
}

val ktorVersion = "3.0.3"

dependencies {
    // DTO sharing: PlayerSnapshot, CollectedMonster, FriendCode come from the
    // same KMP module the clients compile (consumed here via its JVM target).
    implementation(project(":shared-logic"))
    implementation("io.ktor:ktor-server-core:$ktorVersion")
    implementation("io.ktor:ktor-server-cio:$ktorVersion")
    implementation("io.ktor:ktor-server-content-negotiation:$ktorVersion")
    implementation("io.ktor:ktor-server-cors:$ktorVersion")
    implementation("io.ktor:ktor-server-rate-limit:$ktorVersion")
    // WS broadcast hub for the sync API (docs/PHASE3-ACCOUNTS-SYNC.md).
    implementation("io.ktor:ktor-server-websockets:$ktorVersion")
    implementation("io.ktor:ktor-serialization-kotlinx-json:$ktorVersion")
    implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.6.3")
    implementation("org.xerial:sqlite-jdbc:3.47.1.0")
    // Password hashing: argon2id via BouncyCastle's Argon2BytesGenerator.
    implementation("org.bouncycastle:bcprov-jdk18on:1.78.1")
    implementation("ch.qos.logback:logback-classic:1.5.12")

    testImplementation(kotlin("test"))
    testImplementation("io.ktor:ktor-server-test-host:$ktorVersion")
    // WS test client for the sync broadcast hub (server-side plugin arrives
    // with the implementation).
    testImplementation("io.ktor:ktor-client-websockets:$ktorVersion")
}

application {
    mainClass.set("com.cramagotchi.server.MainKt")
}
