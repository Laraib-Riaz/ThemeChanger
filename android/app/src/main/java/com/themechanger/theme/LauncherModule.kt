package com.themechanger.theme

import android.content.Intent
import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.drawable.Drawable
import android.os.Build
import android.provider.Settings
import android.util.Base64
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.WritableArray
import java.io.ByteArrayOutputStream

/**
 * Launcher operations: enumerate launchable apps, launch one, and the
 * default-launcher flow. The RN app itself acts as the home screen (it declares
 * the HOME intent-filter), so JS renders the home/app-drawer using this data.
 */
class LauncherModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = NAME

    @ReactMethod
    fun getInstalledApps(includeSystem: Boolean, promise: Promise) {
        Thread {
            try {
                val pm = reactApplicationContext.packageManager
                val intent = Intent(Intent.ACTION_MAIN, null).apply {
                    addCategory(Intent.CATEGORY_LAUNCHER)
                }
                val resolved = pm.queryIntentActivities(intent, 0)
                val result: WritableArray = Arguments.createArray()

                for (info in resolved) {
                    val ai = info.activityInfo.applicationInfo
                    val isSystem = (ai.flags and ApplicationInfo.FLAG_SYSTEM) != 0
                    if (isSystem && !includeSystem) continue
                    if (ai.packageName == reactApplicationContext.packageName) continue

                    val map = Arguments.createMap()
                    map.putString("packageName", ai.packageName)
                    map.putString("label", info.loadLabel(pm).toString())
                    map.putBoolean("isSystemApp", isSystem)
                    map.putString("icon", drawableToBase64(info.loadIcon(pm)))
                    result.pushMap(map)
                }
                promise.resolve(result)
            } catch (e: Exception) {
                promise.reject("LIST_APPS_FAILED", e.message, e)
            }
        }.start()
    }

    @ReactMethod
    fun launchApp(packageName: String, promise: Promise) {
        try {
            val pm = reactApplicationContext.packageManager
            val launch = pm.getLaunchIntentForPackage(packageName)
            if (launch == null) {
                promise.reject("NO_LAUNCH_INTENT", "No launchable activity for $packageName")
                return
            }
            launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            reactApplicationContext.startActivity(launch)
            promise.resolve(null)
        } catch (e: Exception) {
            promise.reject("LAUNCH_FAILED", e.message, e)
        }
    }

    @ReactMethod
    fun isDefaultLauncher(promise: Promise) {
        val pm = reactApplicationContext.packageManager
        val intent = Intent(Intent.ACTION_MAIN).apply { addCategory(Intent.CATEGORY_HOME) }
        val res = pm.resolveActivity(intent, PackageManager.MATCH_DEFAULT_ONLY)
        val isDefault = res?.activityInfo?.packageName == reactApplicationContext.packageName
        promise.resolve(isDefault)
    }

    @ReactMethod
    fun openSetDefaultLauncher(promise: Promise) {
        try {
            val intent = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
                Intent(Settings.ACTION_HOME_SETTINGS)
            } else {
                Intent(Settings.ACTION_SETTINGS)
            }.apply { addFlags(Intent.FLAG_ACTIVITY_NEW_TASK) }
            reactApplicationContext.startActivity(intent)
            promise.resolve(null)
        } catch (e: Exception) {
            promise.reject("OPEN_SETTINGS_FAILED", e.message, e)
        }
    }

    private fun drawableToBase64(drawable: Drawable): String {
        val width = if (drawable.intrinsicWidth > 0) drawable.intrinsicWidth else 96
        val height = if (drawable.intrinsicHeight > 0) drawable.intrinsicHeight else 96
        val bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.ARGB_8888)
        val canvas = Canvas(bitmap)
        drawable.setBounds(0, 0, canvas.width, canvas.height)
        drawable.draw(canvas)
        val stream = ByteArrayOutputStream()
        bitmap.compress(Bitmap.CompressFormat.PNG, 100, stream)
        bitmap.recycle()
        return "data:image/png;base64," +
            Base64.encodeToString(stream.toByteArray(), Base64.NO_WRAP)
    }

    companion object {
        const val NAME = "LauncherModule"
    }
}
