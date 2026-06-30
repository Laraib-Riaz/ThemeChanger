# Roadmap

Built in safe order — each phase is shippable and de-risks the next. "Everything
together" is the destination; the phases are how we get there without a
big-bang.

> **Current state:** Phases 0–4 are **code-complete** (JS + Kotlin native
> modules) and pass automated checks (types, lint, unit tests, JS bundle, Kotlin
> compile). What remains is **manual on-device confirmation** (see
> [TESTING.md](./TESTING.md)) and Phase 5 polish.

## ✅ Phase 0 — Foundation (DONE)

- React Native 0.86 + TypeScript, Android-focused (iOS scaffolding retained).
- Folder structure, design system (tokens, light/dark theme, accent).
- Responsive utilities (`scale` / `moderateScale` / `useResponsive`).
- Navigation (root stack + bottom tabs), themed.
- Zustand stores: settings, wallpaper, icon.
- Typed service + native-binding layers with safe stubs.
- Screens: Home, Wallpaper, Live, Icons, Settings (Settings fully functional).
- Docs.

**Result:** the app runs, is themable, responsive, and smooth.

## Phase 1 — Still wallpaper

- Add `react-native-image-picker` + `react-native-fs`; implement
  `FileService.pickMedia`.
- Build the **WallpaperModule** (Kotlin): set home/lock/both via
  `WallpaperManager`.
- Wallpaper preview + crop; remember last applied.
- Persist library/settings with **MMKV** (Zustand `persist`).

## Phase 2 — Live wallpaper (video / GIF)

- Implement the **WallpaperService** engine + `LiveWallpaperModule`.
- ExoPlayer/MediaCodec hardware decode; GIF support.
- **All [PERFORMANCE.md](./PERFORMANCE.md) rules**: pause-when-hidden, fps cap,
  resource release, battery-saver fallback.
- Live preview using `react-native-video`.

## Phase 3 — Icon theming

- **IconPackModule**: detect packs, parse `appfilter.xml`, resolve drawables.
- Per-app custom icon + label overrides (stored in `iconStore`).
- Theme/preview UI.

## Phase 4 — Custom launcher (the big one)

- **LauncherActivity** (HOME category) + app drawer with search.
- `LauncherModule`: list/launch apps, default-launcher flow.
- Render themed icons system-wide from the active pack/overrides.
- Home screen: pages, folders, drag-to-arrange, widgets (stretch).
- Handle `QUERY_ALL_PACKAGES` Play Console justification.

## Phase 5 — Polish & ship

- Onboarding, empty states, micro-animations (Reanimated).
- Storage management (clear cache, manage library size).
- Performance pass (frame profiling, battery measurement).
- Release signing, Play Store listing, privacy policy (on-device, no backend).

## Backlog / stretch

- Theme presets (bundle wallpaper + icons + accent as a one-tap "theme").
- Import/export themes as a file (still no backend).
- Always-on-display styling, widget gallery.
