# Features & Platform Limits

## Feature matrix

| Feature | Android | iOS | Where it lives |
|---|---|---|---|
| Set home wallpaper (image) | ✅ Programmatic | ❌ Manual save only | Phase 1 |
| Set lock-screen wallpaper | ✅ API 24+ | ❌ No API | Phase 1 |
| Video / GIF live wallpaper | ✅ Native `WallpaperService` | ❌ No API | Phase 2 |
| Apply icon pack to all apps | ✅ via custom launcher | ❌ | Phase 3 + 4 |
| Per-app custom icon | ✅ via launcher | ⚠️ Shortcut hack | Phase 3 + 4 |
| Light / dark / system theme (in-app) | ✅ | ✅ | Phase 0 ✔ |
| Accent color customization | ✅ | ✅ | Phase 0 ✔ |

## Why Android-only for the device-changing features

Android exposes real OS-level APIs:
- `WallpaperManager.setBitmap(..., FLAG_SYSTEM | FLAG_LOCK)` for wallpapers.
- `WallpaperService` (a live wallpaper engine) for animated wallpapers.
- A **home-screen launcher** can render every app's icon, so an icon theme can
  be applied globally.

iOS sandboxes all of this. The best an iOS app can do is save media to Photos and
ask the user to apply it manually — so iOS is kept as scaffolding only.

## Detailed feature specs

### 1. Still wallpaper (Phase 1)
- Pick image from gallery → preview → choose target (home / lock / both) → apply.
- Crop/scale to fit screen; remember the last applied per target.

### 2. Live wallpaper (Phase 2)
- Pick a video or GIF → preview → register as the active live wallpaper.
- Engine loops the media, **auto-pauses when the screen is off**, caps to 30fps,
  and uses hardware decoding (see [PERFORMANCE.md](./PERFORMANCE.md)).

### 3. Icon theming (Phase 3)
- Detect installed icon packs (standard `appfilter.xml` format).
- Apply a pack; allow per-app custom icon + label overrides.

### 4. Custom launcher (Phase 4)
- Acts as a home-screen replacement so themed icons apply system-wide.
- App drawer, search, drag-to-arrange, folders.
- User sets it as the default home app (system dialog).

### 5. Theme & personalization (Phase 0 — done)
- Light / dark / follow-system.
- Accent color picker.
- Responsive across phones and tablets.

See [ROADMAP.md](./ROADMAP.md) for sequencing.
