package com.themechanger.theme

import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.WritableArray

/**
 * Detects installed icon packs. Icon packs advertise themselves via well-known
 * launcher theme intents. The active pack is persisted; the JS launcher renders
 * icons using it (resolving drawables happens when the launcher draws an app).
 */
class IconPackModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = NAME

    @ReactMethod
    fun getInstalledIconPacks(promise: Promise) {
        Thread {
            try {
                val pm = reactApplicationContext.packageManager
                val found = LinkedHashMap<String, String>() // pkg -> label

                for (action in ICON_PACK_ACTIONS) {
                    val intent = Intent(action)
                    val list = pm.queryIntentActivities(intent, PackageManager.GET_META_DATA)
                    for (info in list) {
                        val pkg = info.activityInfo.packageName
                        if (!found.containsKey(pkg)) {
                            found[pkg] = info.loadLabel(pm).toString()
                        }
                    }
                }

                val result: WritableArray = Arguments.createArray()
                for ((pkg, label) in found) {
                    val map = Arguments.createMap()
                    map.putString("packageName", pkg)
                    map.putString("label", label)
                    result.pushMap(map)
                }
                promise.resolve(result)
            } catch (e: Exception) {
                promise.reject("ICON_PACKS_FAILED", e.message, e)
            }
        }.start()
    }

    @ReactMethod
    fun applyIconPack(packageName: String, promise: Promise) {
        // Persist the choice; the launcher draws from it. (No system-wide write
        // exists on Android — only a launcher can re-skin icons.)
        reactApplicationContext
            .getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_ACTIVE_PACK, packageName)
            .apply()
        promise.resolve(true)
    }

    companion object {
        const val NAME = "IconPackModule"
        private const val PREFS = "theme_icon_pack"
        private const val KEY_ACTIVE_PACK = "active_pack"
        private val ICON_PACK_ACTIONS = listOf(
            "org.adw.launcher.THEMES",
            "com.gau.go.launcherex.theme",
            "com.novalauncher.THEME",
            "app.lawnchair.icons.THEMED_ICON",
        )
    }
}
