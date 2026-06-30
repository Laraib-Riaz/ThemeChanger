package com.themechanger.theme

import android.app.WallpaperManager
import android.content.Context

/**
 * Tiny persistent holder for the live wallpaper's current media source URI.
 * Shared between the JS-facing module and the wallpaper service.
 */
object LiveWallpaperStore {
    private const val PREFS = "theme_live_wallpaper"
    private const val KEY_SOURCE = "source_uri"

    fun setSource(context: Context, uri: String) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_SOURCE, uri)
            .apply()
    }

    fun getSource(context: Context): String? =
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .getString(KEY_SOURCE, null)

    fun isActive(context: Context): Boolean {
        val info = WallpaperManager.getInstance(context).wallpaperInfo ?: return false
        return info.packageName == context.packageName
    }
}
