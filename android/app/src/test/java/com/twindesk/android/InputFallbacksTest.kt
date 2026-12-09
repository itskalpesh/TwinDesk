package com.twindesk.android

import org.junit.Assert.assertEquals
import org.junit.Test

class InputFallbacksTest {
    @Test
    fun android15AllAppsHasIntentThenHomeFallback() {
        assertEquals(
            listOf("intent:android.intent.action.ALL_APPS", "global:home"),
            InputFallbacks.allAppsActions(35)
        )
    }

    @Test
    fun olderAndroidUsesVisibleHomeFallback() {
        assertEquals(listOf("global:home"), InputFallbacks.allAppsActions(28))
    }
}
