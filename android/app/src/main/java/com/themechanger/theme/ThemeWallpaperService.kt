package com.themechanger.theme

import android.media.MediaPlayer
import android.net.Uri
import android.service.wallpaper.WallpaperService
import android.view.SurfaceHolder

/**
 * Live (video) wallpaper engine.
 *
 * Performance is a hard requirement (see docs/PERFORMANCE.md):
 *  - Playback PAUSES when the wallpaper is not visible (screen off / app on top),
 *    so it does zero work in the background.
 *  - Uses MediaPlayer => hardware video decoding.
 *  - No audio (volume set to 0).
 *  - Resources are released when the surface is destroyed.
 */
class ThemeWallpaperService : WallpaperService() {

    override fun onCreateEngine(): Engine = VideoEngine()

    inner class VideoEngine : Engine() {
        private var player: MediaPlayer? = null

        override fun onSurfaceCreated(holder: SurfaceHolder) {
            super.onSurfaceCreated(holder)
            val source = LiveWallpaperStore.getSource(this@ThemeWallpaperService)
            if (source == null) return
            try {
                player = MediaPlayer().apply {
                    setSurface(holder.surface)
                    setDataSource(this@ThemeWallpaperService, Uri.parse(source))
                    isLooping = true
                    setVolume(0f, 0f) // wallpapers are silent
                    setOnPreparedListener { mp ->
                        if (isVisible) mp.start()
                    }
                    prepareAsync()
                }
            } catch (_: Exception) {
                releasePlayer()
            }
        }

        override fun onVisibilityChanged(visible: Boolean) {
            super.onVisibilityChanged(visible)
            val mp = player ?: return
            try {
                if (visible) {
                    if (!mp.isPlaying) mp.start()
                } else {
                    if (mp.isPlaying) mp.pause()
                }
            } catch (_: IllegalStateException) {
                // player not ready yet; ignore
            }
        }

        override fun onSurfaceDestroyed(holder: SurfaceHolder) {
            super.onSurfaceDestroyed(holder)
            releasePlayer()
        }

        override fun onDestroy() {
            super.onDestroy()
            releasePlayer()
        }

        private fun releasePlayer() {
            try {
                player?.stop()
            } catch (_: IllegalStateException) {
            }
            player?.release()
            player = null
        }
    }
}
