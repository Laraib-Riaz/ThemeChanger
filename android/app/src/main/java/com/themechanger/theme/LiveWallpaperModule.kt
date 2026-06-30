package com.themechanger.theme

import android.app.WallpaperManager
import android.content.ComponentName
import android.content.Intent
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

/**
 * Stages a video as the live wallpaper source and opens the system
 * live-wallpaper chooser so the user confirms (Android never lets an app set a
 * live wallpaper silently).
 */
class LiveWallpaperModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = NAME

    @ReactMethod
    fun applyLiveWallpaper(uri: String, promise: Promise) {
        try {
            val ctx = reactApplicationContext
            LiveWallpaperStore.setSource(ctx, uri)

            val intent = Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER).apply {
                putExtra(
                    WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT,
                    ComponentName(ctx, ThemeWallpaperService::class.java),
                )
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            val activity = reactApplicationContext.currentActivity
            if (activity != null) {
                activity.startActivity(intent)
            } else {
                ctx.startActivity(intent)
            }
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("LIVE_WALLPAPER_FAILED", e.message, e)
        }
    }

    @ReactMethod
    fun isLiveWallpaperActive(promise: Promise) {
        promise.resolve(LiveWallpaperStore.isActive(reactApplicationContext))
    }

    companion object {
        const val NAME = "LiveWallpaperModule"
    }
}
