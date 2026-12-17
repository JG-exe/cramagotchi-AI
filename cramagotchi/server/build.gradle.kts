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
    // WS broadcast hub for the sync API (docs/PHASE3-ACCOUNTS-SYNC.md).
    implementation("io.ktor:ktor-server-websockets:$ktorVersion")
    implementation("io.ktor:ktor-serialization-kotlinx-json:$ktorVersion")
    implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.6.3")
    implementation("org.postgresql:postgresql:42.7.4")
    // Password hashing: argon2id via BouncyCastle's Argon2BytesGenerator.
    implementation("org.bouncycastle:bcprov-jdk18on:1.78.1")
    implementation("ch.qos.logback:logback-classic:1.5.12")
    // Local-run fallback driver (JDBC_URL unset). Production always sets
    // JDBC_URL to Postgres; the fallback is ephemeral by design and warns.
    runtimeOnly("com.h2database:h2:2.3.232")

    testImplementation(kotlin("test"))
    testImplementation("io.ktor:ktor-server-test-host:$ktorVersion")
    // WS test client for the sync broadcast hub (server-side plugin arrives
    // with the implementation).
    testImplementation("io.ktor:ktor-client-websockets:$ktorVersion")
    // Tests run against H2 in PostgreSQL compatibility mode; production runs
    // against Postgres itself (JDBC_URL env var).
    testImplementation("com.h2database:h2:2.3.232")
}

application {
    mainClass.set("com.cramagotchi.server.MainKt")
}
