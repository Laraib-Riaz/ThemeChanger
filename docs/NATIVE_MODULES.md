# Native Modules (Android)

Each feature that touches the OS is a small Kotlin native module. JavaScript
calls them through typed wrappers in `src/native/index.ts`.

**Status: all four modules are implemented** in package
`com.themechanger.theme` (`android/app/src/main/java/com/themechanger/theme/`)
and registered via `ThemePackage`. On non-Android platforms (or in tests) the
JS wrapper falls back to a stub that rejects with a readable message, so the JS
app always runs. The phase labels below are historical build order.

> All methods return Promises. Errors must be rejected with a stable `code` and a
> human-readable message.

## 1. WallpaperModule — Phase 1

Sets still images as the wallpaper.

```ts
setWallpaper(uri: string, target: 'home' | 'lock' | 'both'): Promise<boolean>
supportsLockScreen(): Promise<boolean>
```

Implementation notes:
- Use `WallpaperManager.getInstance(context)`.
- `setBitmap(bitmap, null, true, FLAG_SYSTEM)` for home,
  `FLAG_LOCK` for lock (API 24+). `FLAG_SYSTEM or FLAG_LOCK` for both.
- Decode/scale the bitmap off the main thread; downsample to screen size to
  avoid OOM on large images.
- Permission: `android.permission.SET_WALLPAPER` (normal, auto-granted).

## 2. LiveWallpaperModule + WallpaperService — Phase 2

Registers and applies a video/GIF live wallpaper.

```ts
applyLiveWallpaper(uri: string): Promise<boolean>   // stages media, opens chooser
isLiveWallpaperActive(): Promise<boolean>
```

Implementation notes:
- Implement a `class ThemeWallpaperService : WallpaperService` with an `Engine`
  that renders to the `SurfaceHolder`.
- Decode video with `MediaPlayer`/`ExoPlayer` (hardware codec); GIFs via a frame
  loop.
- `applyLiveWallpaper` copies the file into app storage, sets it as the current
  source, and launches
  `Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER)` with the service
  component so the user confirms.
- **Performance is mandatory** — see [PERFORMANCE.md](./PERFORMANCE.md):
  pause on `onVisibilityChanged(false)`, cap FPS, release codec when hidden.

## 3. IconPackModule — Phase 3

Reads installed icon packs and resolves themed icons.

```ts
getInstalledIconPacks(): Promise<IconPack[]>
applyIconPack(packageName: string): Promise<boolean>
```

Implementation notes:
- Query packages declaring icon-pack intents
  (`org.adw.launcher.THEMES`, `com.gau.go.launcherex.theme`, etc.).
- Parse the pack's `appfilter.xml` to map component → drawable.
- "Apply" persists the selected pack; the launcher (Phase 4) renders from it.

## 4. LauncherModule + LauncherActivity — Phase 4

The custom home screen that makes themed icons system-wide.

```ts
getInstalledApps(includeSystem: boolean): Promise<InstalledApp[]>
launchApp(packageName: string): Promise<void>
isDefaultLauncher(): Promise<boolean>
openSetDefaultLauncher(): Promise<void>
```

Implementation notes:
- `LauncherActivity` declares `intent-filter` with
  `android.intent.category.HOME` + `DEFAULT` and `LAUNCHER`.
- List apps via `PackageManager.queryIntentActivities(LAUNCHER)`.
- Listing all apps needs `QUERY_ALL_PACKAGES` — see [PERMISSIONS.md](./PERMISSIONS.md).
- Resolve each app's icon through the active icon pack/overrides before drawing.

## Bridging style

Use the standard React Native module pattern (`ReactContextBaseJavaModule` +
`@ReactMethod`, registered through a `ReactPackage` in `MainApplication.kt`).
New-architecture TurboModules are an optional later optimization; the classic
bridge is fine for these call volumes.
