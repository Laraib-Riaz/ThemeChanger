# Android Permissions & Play Store Policy

## Permissions by feature

| Permission | Feature | Type | Notes |
|------------|---------|------|-------|
| `SET_WALLPAPER` | Still & live wallpaper | Normal | Auto-granted, no prompt |
| `READ_MEDIA_IMAGES` | Pick images (Android 13+) | Runtime | Replaces `READ_EXTERNAL_STORAGE` |
| `READ_MEDIA_VIDEO` | Pick videos (Android 13+) | Runtime | |
| `READ_EXTERNAL_STORAGE` | Pick media (Android ≤ 12) | Runtime | Legacy fallback |
| `QUERY_ALL_PACKAGES` | List all apps for the launcher | Sensitive | **Needs Play Console justification** |
| `EXPAND_STATUS_BAR` | Launcher quick toggles (optional) | Normal | Only if implemented |

> Prefer the **Android Photo Picker** (no permission needed) for picking media
> where possible; fall back to `READ_MEDIA_*` only when you need broader access.

## QUERY_ALL_PACKAGES — important

Listing every installed app (needed for a launcher/app-drawer and to theme all
icons) requires `QUERY_ALL_PACKAGES`, which Google treats as **sensitive**.

- On the Play Console you must declare it and justify it. **"The app is a
  launcher / home-screen replacement"** is an accepted use case.
- Alternative if you avoid full listing: declare specific `<queries>` in the
  manifest instead of the broad permission — but a general launcher genuinely
  needs the broad one.

## Being a default launcher

- Declare an activity with `category HOME` + `DEFAULT` and `LAUNCHER`.
- You **cannot** force yourself as default — you send the user to the system
  "Default apps → Home app" screen (`openSetDefaultLauncher`).
- Handle being launched via the HOME intent (back button returns to your home).

## Live wallpaper

- Declare the `WallpaperService` in the manifest with
  `android.permission.BIND_WALLPAPER` (held by the system, not requested by you)
  and a `<meta-data>` pointing to the wallpaper XML.
- Apply via `ACTION_CHANGE_LIVE_WALLPAPER` — the **user confirms** in the system
  preview; you can't set it silently.

## Runtime permission UX

- Request media permission **in context** (when the user taps "pick"), not at
  startup.
- If denied, show a soft explanation + a button to open app settings.
- Always degrade gracefully — never crash on a denied permission.

## Scoped storage

Target a recent `compileSdk`/`targetSdk` and use scoped storage. Copy picked
media into the app's own storage (`getFilesDir`) before using it as a wallpaper
source, so it survives even if the original is deleted.
