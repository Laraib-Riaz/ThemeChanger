package com.themechanger.theme

import android.app.WallpaperManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.os.Build
import android.util.DisplayMetrics
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import java.io.InputStream

/**
 * Sets still images as the home / lock-screen wallpaper using WallpaperManager.
 *
 * Heavy work (decode + scale) runs off the JS thread; the bitmap is downsampled
 * to the screen size to avoid OutOfMemory on large photos.
 */
class WallpaperModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = NAME

    @ReactMethod
    fun supportsLockScreen(promise: Promise) {
        // Separate lock-screen wallpaper is supported on Android 7.0 (API 24)+.
        promise.resolve(Build.VERSION.SDK_INT >= Build.VERSION_CODES.N)
    }

    @ReactMethod
    fun setWallpaper(uri: String, target: String, promise: Promise) {
        Thread {
            try {
                val ctx = reactApplicationContext
                val manager = WallpaperManager.getInstance(ctx)
                val bitmap = decodeScaled(uri)
                    ?: run {
                        promise.reject("DECODE_FAILED", "Could not read image at $uri")
                        return@Thread
                    }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                    val flags = when (target) {
                        "home" -> WallpaperManager.FLAG_SYSTEM
                        "lock" -> WallpaperManager.FLAG_LOCK
                        else -> WallpaperManager.FLAG_SYSTEM or WallpaperManager.FLAG_LOCK
                    }
                    manager.setBitmap(bitmap, null, true, flags)
                } else {
                    // Pre-N: no separate lock screen; sets the system wallpaper.
                    manager.setBitmap(bitmap)
                }
                bitmap.recycle()
                promise.resolve(true)
            } catch (e: Exception) {
                promise.reject("SET_WALLPAPER_FAILED", e.message, e)
            }
        }.start()
    }

    /** Decode the image, downsampled to roughly the screen resolution. */
    private fun decodeScaled(uri: String): Bitmap? {
        val resolver = reactApplicationContext.contentResolver
        val parsed = Uri.parse(uri)
        val metrics: DisplayMetrics = reactApplicationContext.resources.displayMetrics
        val targetW = metrics.widthPixels
        val targetH = metrics.heightPixels

        // First pass: read bounds only.
        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        openStream(resolver, parsed)?.use { BitmapFactory.decodeStream(it, null, bounds) }
        if (bounds.outWidth <= 0 || bounds.outHeight <= 0) return null

        // Compute sample size (power of two) so the decoded bitmap >= screen.
        var sample = 1
        while (bounds.outWidth / (sample * 2) >= targetW &&
            bounds.outHeight / (sample * 2) >= targetH
        ) {
            sample *= 2
        }

        val opts = BitmapFactory.Options().apply { inSampleSize = sample }
        return openStream(resolver, parsed)?.use {
            BitmapFactory.decodeStream(it, null, opts)
        }
    }

    private fun openStream(
        resolver: android.content.ContentResolver,
        uri: Uri,
    ): InputStream? =
        when (uri.scheme) {
            "content", "file" -> resolver.openInputStream(uri)
            null -> java.io.File(uri.toString()).inputStream()
            else -> resolver.openInputStream(uri)
        }

    companion object {
        const val NAME = "WallpaperModule"
    }
}
