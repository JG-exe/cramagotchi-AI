package com.cramagotchi.sync

import com.cramagotchi.export.TsExport

/**
 * The dice roll that belongs to a [SyncEvent]. A graduation needs one for the
 * new egg's colour and the retired monster's pose. Every device reads it from
 * the event's id, so they all get the same result without sending it along.
 */
@TsExport
object EventRoll {
    /**
     * A number in [0, 1), always the same for the same [eventId]. Changing this
     * gives devices on different app versions different colours.
     *
     * FNV-1a over the characters, then MurmurHash3's final mix so ids that
     * differ in one character still land far apart. Int arithmetic only: it
     * wraps the same way on JS and the JVM.
     */
    fun rollFor(eventId: String): Double {
        var hash = -2128831035
        for (char in eventId) hash = (hash xor char.code) * 16777619
        hash = (hash xor (hash ushr 16)) * -2048144789
        hash = (hash xor (hash ushr 13)) * -1028477387
        hash = hash xor (hash ushr 16)
        return (hash ushr 1) / 2147483648.0
    }
}
