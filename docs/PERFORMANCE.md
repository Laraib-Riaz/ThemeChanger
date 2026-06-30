# Performance: Battery, Heat & Smoothness

The app must stay **smooth (60fps)** and must **not overheat the phone or drain
the battery** — this is a hard requirement, especially for live wallpapers and
the launcher.

## The big risk: live video wallpaper

A naively-built video wallpaper is the #1 cause of heat and battery drain. Our
live wallpaper engine (Phase 2) MUST follow these rules:

1. **Pause when not visible.** In the `WallpaperService.Engine`, on
   `onVisibilityChanged(false)` → pause the player and stop the render loop.
   Resume only when visible. (When the screen is off or another app is
   fullscreen, the wallpaper does zero work.)
2. **Cap the frame rate.** Default **30fps**, configurable down to 24fps.
   Most wallpapers don't need 60fps; halving frames roughly halves GPU cost.
3. **Hardware decoding only.** Use the device video codec (MediaCodec/ExoPlayer),
   never software decoding.
4. **Release resources when hidden.** Free the codec/surface when the engine is
   destroyed or long-hidden; re-acquire lazily.
5. **Right-size the media.** Downscale the source to the screen resolution before
   looping; never decode a 4K video onto a 1080p screen.
6. **No audio track** decoding for wallpapers.
7. **Respect battery saver.** When the OS is in power-save mode, drop to a static
   frame (or lowest fps).

## JS / UI thread smoothness

- **Animations run on the native driver / UI thread.** `Button` uses
  `useNativeDriver: true`; richer animations use Reanimated (worklets run off the
  JS thread). This keeps gestures at 60fps even if JS is busy.
- **Lists are virtualized.** Wallpaper grids and the app drawer use
  `FlatList`/`FlashList` with fixed item sizes and `getItemLayout` where possible.
- **Thumbnails, not full images, in grids.** Generate and cache thumbnails;
  decode full-resolution media only on the preview/apply screen.
- **Memoize.** `useMemo`/`React.memo` on grid items; avoid recreating styles each
  render (precompute from the theme).
- **Avoid bridge spam.** Batch native calls; don't poll native modules in a loop.

## Launcher smoothness (Phase 4)

- Cache resolved/themed icons to disk; don't re-resolve the icon pack on every
  draw.
- Virtualize the app drawer; lazy-load icons as rows scroll into view.
- Keep the home screen's animated layers cheap (no full-screen blur per frame).

## Measuring

- Use the in-app **Perf Monitor** (`adb shell dumpsys gfxinfo`, Flipper, or the
  RN dev menu → Perf Monitor) to watch frame drops.
- Check battery with `adb shell dumpsys batterystats` before/after enabling a
  live wallpaper.
- Target: **< 2% battery/hour** added by an active live wallpaper on a mid-range
  device, and **no sustained frame drops** while scrolling the drawer.
