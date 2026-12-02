package com.cramagotchi.network

import com.cramagotchi.export.TsExport
import kotlinx.serialization.Serializable

/** Error taxonomy shared by every endpoint parser — silent-failure friendly. */
@TsExport
enum class NetworkErrorKind {
    BAD_REQUEST,
    UNAUTHORIZED,
    NOT_FOUND,
    SERVER_ERROR,
    UNREACHABLE,
    /** 2xx but the body could not be decoded into the expected DTO. */
    MALFORMED
}

@TsExport
data class NetworkFailure(val kind: NetworkErrorKind, val status: Int? = null)

/** One friend-code identity as minted by `POST /players`. */
@TsExport
data class Registration(val code: String, val deviceToken: String)

@TsExport
@Serializable
data class HttpHeader(val name: String, val value: String)

/** Transport-neutral HTTP request description — each platform executes it. */
@TsExport
@Serializable
data class HttpRequestSpec(
    val method: String,
    val path: String,
    val headers: Map<String, String> = emptyMap(),
    val body: String? = null
) {
    /**
     * Headers as a plain list — the web transport's view, because Kotlin
     * Map iteration does not cross the JS boundary cleanly.
     */
    fun headerEntries(): List<HttpHeader> = headers.map { HttpHeader(it.key, it.value) }
}

@TsExport
data class RegisterOutcome(val registration: Registration? = null, val failure: NetworkFailure? = null)

@TsExport
data class SnapshotOutcome(val snapshot: com.cramagotchi.sync.PlayerSnapshot? = null, val failure: NetworkFailure? = null)
