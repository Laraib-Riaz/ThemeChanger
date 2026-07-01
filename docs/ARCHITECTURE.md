# Architecture

## Layered design

The app is split into clear layers. Each layer only talks to the one directly
below it, which keeps things testable and easy to reason about.

```
┌─────────────────────────────────────────────┐
│  Screens (src/screens)                       │  what the user sees
│  + Components (src/components)               │  themed, responsive UI
│  + Design system (src/design-system)        │  tokens, theme, responsive
├─────────────────────────────────────────────┤
│  State (src/state) — Zustand stores          │  app state (theme, library…)
├─────────────────────────────────────────────┤
│  Services (src/services)                     │  use-case orchestration
├─────────────────────────────────────────────┤
│  Native bindings (src/native)                │  typed JS ↔ native bridge
├─────────────────────────────────────────────┤
│  Android native (android/.../*)              │  WallpaperManager, Launcher…
└─────────────────────────────────────────────┘
```

### Why this shape

- **Screens never call native modules directly.** They call a **service**
  (e.g. `WallpaperService.apply(...)`). The service updates the **store** and
  calls the **native binding**. Swapping or mocking native code touches one file.
- **Stores hold state only** — no side effects. Applying a wallpaper to the OS is
  a service concern, not a store concern.
- **Native bindings are typed and safe.** `src/native/index.ts` wraps each
  Android module. If the module isn't built yet, calls reject with a clear
  message instead of crashing — so the JS app always runs.

## Data flow example: applying a wallpaper

```
WallpaperScreen
   │  FileService.pickMedia('image')         → returns MediaAsset
   │  WallpaperService.apply(asset,'home')
   │       ├─ WallpaperModule.setWallpaper() → native WallpaperManager
   │       └─ wallpaperStore.markApplied()   → UI reflects new state
   ▼
UI updates from the store
```

## Theming flow

```
settingsStore (themeMode, accentColor)
        │
ThemeProvider  ── resolves light/dark (+ system) and applies accent
        │
useTheme()  ←─ every component reads colors/spacing/typography from here
        │
AppProviders also bridges the theme into React Navigation
```

## State management

[Zustand](https://github.com/pmndrs/zustand) — minimal, hook-based, no
boilerplate. Stores:

| Store | Responsibility |
|-------|----------------|
| `settingsStore` | theme mode, accent color, onboarding flag |
| `wallpaperStore` | media library + currently applied wallpapers |
| `iconStore` | installed apps, icon packs, active pack, per-app overrides |

Persistence is **implemented**: stores use Zustand's `persist` middleware backed
by MMKV (`src/state/storage.ts`), so preferences, the media library, the active
icon pack, and per-app overrides survive restarts. (The volatile installed-apps
list is not persisted — it's re-fetched each launch.)

## Native bridge contract

See [NATIVE_MODULES.md](./NATIVE_MODULES.md) for the full method-by-method
contract each Android module must implement.
