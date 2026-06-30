# Theme Studio — Android Theme Customizer

A free React Native app (Android-first) that lets users customize their phone's
look: **wallpaper**, **lock screen**, **live video/GIF wallpapers**, and
**system-wide app icons**. No backend — everything runs on-device.

> **Platform note:** iOS scaffolding is kept in the repo, but the feature set is
> Android-only by design (iOS does not allow programmatic wallpaper/lock/icon
> changes). We **launch on Android**.

## Documentation index

| Doc | What's inside |
|-----|---------------|
| [SETUP.md](./SETUP.md) | Install toolchain, run, and build the app |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Layers, data flow, how JS talks to native |
| [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md) | Every folder explained |
| [FEATURES.md](./FEATURES.md) | Full feature spec + platform limits |
| [NATIVE_MODULES.md](./NATIVE_MODULES.md) | The Android native modules & their contracts |
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | Tokens, theming, components |
| [RESPONSIVE.md](./RESPONSIVE.md) | How the UI adapts to every device |
| [PERFORMANCE.md](./PERFORMANCE.md) | Battery / thermal / smoothness rules |
| [PERMISSIONS.md](./PERMISSIONS.md) | Android permissions & Play Store policy |
| [ROADMAP.md](./ROADMAP.md) | Phased build plan |
| [DECISIONS.md](./DECISIONS.md) | Tech choices and rationale |

## Quick start

```bash
# from the ThemeChanger/ project root
npm install
npm start            # terminal 1 — Metro bundler
npm run android      # terminal 2 — build & launch on device/emulator
```

See [SETUP.md](./SETUP.md) for prerequisites (JDK 17, Android SDK, etc.).

## Status

**All phases implemented (code-complete).** Wallpaper, live video wallpaper,
icon-pack theming, and the custom launcher are built — both the JS and the
Android native (Kotlin) modules. Persistence uses MMKV.

Verified automatically:
- `tsc --noEmit` ✔  · `eslint` ✔ (0 errors) · `jest` ✔ (22 tests) · Android JS
  bundle ✔ · Android Kotlin compile ✔

Still requires a **physical device / emulator** for manual confirmation of the
OS-level actions (actually setting a wallpaper, applying the live wallpaper, and
running as the default launcher) — these can't be exercised in unit tests. See
[ROADMAP.md](./ROADMAP.md) and [TESTING.md](./TESTING.md).
