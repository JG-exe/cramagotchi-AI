package com.cramagotchi.server

import org.bouncycastle.crypto.generators.Argon2BytesGenerator
import org.bouncycastle.crypto.params.Argon2Parameters
import java.security.MessageDigest
import java.security.SecureRandom

/**
 * argon2id password hashing (docs/PHASE3-ACCOUNTS-SYNC.md).
 *
 * Hashes are stored as a single PHC string in the `password_hash` column:
 *
 *     $argon2id$v=19$m=16384,t=3,p=1$<salt-base64>$<hash-base64>
 *
 * Salt is 16 random bytes per hash; verification re-derives the hash with the
 * stored salt/params and compares in constant time. Plaintext is never stored
 * or logged — only these encodings ever leave this object.
 */
object Argon2id {

    private const val MEMORY_KB = 16_384
    private const val ITERATIONS = 3
    private const val PARALLELISM = 1
    private const val HASH_BYTES = 32
    private const val SALT_BYTES = 16

    private val rng = SecureRandom()

    /** Hash [password]; [salt] defaults to fresh random bytes (always salted). */
    fun hash(password: String, salt: ByteArray = newSalt()): String {
        val hash = derive(password, salt, MEMORY_KB, ITERATIONS, PARALLELISM, HASH_BYTES)
        return "\$argon2id\$v=19\$m=$MEMORY_KB,t=$ITERATIONS,p=$PARALLELISM" +
            "\$${b64(salt)}\$${b64(hash)}"
    }

    /** Verify [password] against a stored PHC encoding, in constant time. */
    fun verify(password: String, encoded: String): Boolean {
        val parts = encoded.split('$').filter { it.isNotBlank() }
        // ["argon2id", "v=19", "m=…,t=…,p=…", salt, hash]
        if (parts.size != 5 || parts[0] != "argon2id") return false
        val params = parts[2].split(',').associate { entry ->
            val kv = entry.split('=', limit = 2)
            if (kv.size != 2) return false
            val value = kv[1].toIntOrNull() ?: return false
            kv[0] to value
        }
        val memory = params["m"] ?: return false
        val iterations = params["t"] ?: return false
        val parallelism = params["p"] ?: return false
        val salt = unb64(parts[3])
        val expected = unb64(parts[4])
        val actual = derive(password, salt, memory, iterations, parallelism, expected.size)
        return MessageDigest.isEqual(expected, actual)
    }

    private fun derive(
        password: String,
        salt: ByteArray,
        memoryKb: Int,
        iterations: Int,
        parallelism: Int,
        hashBytes: Int
    ): ByteArray {
        val params = Argon2Parameters.Builder(Argon2Parameters.ARGON2_id)
            .withVersion(Argon2Parameters.ARGON2_VERSION_13)
            .withSalt(salt)
            .withParallelism(parallelism)
            .withMemoryAsKB(memoryKb)
            .withIterations(iterations)
            .build()
        val out = ByteArray(hashBytes)
        Argon2BytesGenerator().apply {
            init(params)
            generateBytes(password.toByteArray(Charsets.UTF_8), out, 0, out.size)
        }
        return out
    }

    private fun newSalt(): ByteArray = ByteArray(SALT_BYTES).also { rng.nextBytes(it) }

    private fun b64(bytes: ByteArray): String =
        java.util.Base64.getEncoder().withoutPadding().encodeToString(bytes)

    private fun unb64(text: String): ByteArray =
        java.util.Base64.getDecoder().decode(text)
}
