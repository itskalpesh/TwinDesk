// TwinDesk — Copyright (C) 2026 inukaasith. GPL-3.0, see LICENSE.
// The computer's mouse and keyboard on this phone without wireless debugging.
package com.twindesk.android

/**
 * Pure Android-system-action policy for keys that Accessibility can handle without relying
 * on the current app's focused node or its package-specific UI.
 *
 * Moto G64 / stock Android 15 maps ALL_APPS to the launcher drawer through a best-effort
 * intent. If the launcher does not accept that intent, callers must keep a visible fallback:
 * use the Home action and open the launcher explicitly with the package/activity intent.
 */
object InputFallbacks {
    fun allAppsActions(sdk: Int): List<String> = when {
        sdk >= 29 -> listOf("intent:android.intent.action.ALL_APPS", "global:home")
        else -> listOf("global:home")
    }
}
