package com.cramagotchi.android

import com.cramagotchi.engine.CramagotchiEngine
import com.cramagotchi.model.EvolutionStage
import com.cramagotchi.model.MonsterStatus
import com.cramagotchi.model.TaskWeight
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

/**
 * Verifies the Android app's KMP engine integration and the asset packaging
 * contract between :androidApp:bundleWebApp and MainActivity's WebView shell.
 */
class AndroidAppTest {

    @Test
    fun testAndroidAppInitializesEngine() {
        val state = CramagotchiEngine.createInitialState("AndroidMunch", 2000.0)
        assertEquals("AndroidMunch", state.monster.name)
        assertEquals(EvolutionStage.EGG, state.monster.stage)
        assertEquals(MonsterStatus.IDLE, state.monster.status)
        assertEquals(0, state.tasks.size)
    }

    @Test
    fun testAndroidTaskFeedingWorkflow() {
        var state = CramagotchiEngine.createInitialState("AndroidMunch", 2000.0)
        state = CramagotchiEngine.addTask(state, "Android Study", TaskWeight.SNACK, 2000.0)

        assertEquals(1, state.tasks.size)
        assertFalse(state.tasks[0].completed)

        state = CramagotchiEngine.completeTask(state, state.tasks[0].id, 2000.0)
        assertTrue(state.tasks[0].completed)
        assertEquals(10, state.monster.xp)
        assertEquals(MonsterStatus.EATING, state.monster.status)
    }

    @Test
    fun testTaskIdsStayUniqueAfterRestore() {
        // Simulate a restored state that already contains "task-1"
        val restored = CramagotchiEngine.addTask(
            CramagotchiEngine.createInitialState("M", 1000.0),
            "Existing", TaskWeight.SNACK, 1000.0
        )
        val afterRestore = CramagotchiEngine.addTask(restored, "New", TaskWeight.MEAL, 2000.0)
        assertTrue(afterRestore.tasks[0].id != afterRestore.tasks[1].id)
    }

    @Test
    fun testShellServesEveryFileThePageAsksFor() {
        // Gradle runs unit tests from the module folder.
        val bundle = File("build/generated/webappAssets/webapp")
        val page = File(bundle, assetPathFor("")).readText()
        assertTrue(page.contains("<base href=\"/\">"))

        val references = Regex("""(?:src|href)="([^"/:][^":]*)"""").findAll(page)
            .map { it.groupValues[1] }.toSet()
        assertTrue(references.any { it.endsWith(".js") })
        assertTrue(references.any { it.endsWith(".css") })
        references.forEach { assertTrue("missing $it", File(bundle, assetPathFor(it)).isFile) }
    }

    @Test
    fun testShellColoursMatchThePageThemes() {
        val colours = File("src/main/res/values/colors.xml").readText()
        val themes = File("../shared-app/src/app/services/theme.service.ts").readText()
        for (theme in listOf("light", "dark")) {
            val page = Regex("""$theme: '(#[0-9A-Fa-f]{6})'""").find(themes)!!.groupValues[1]
            assertTrue(colours.contains("""<color name="page_$theme">$page</color>"""))
        }
    }
}
