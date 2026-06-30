# Folder Structure

```
ThemeChanger/
├── android/                         # Native Android project (Gradle)
│   └── app/src/main/java/com/themechanger/
│       ├── MainActivity.kt
│       ├── MainApplication.kt
│       ├── wallpaper/               # (Phase 1) WallpaperModule
│       ├── livewallpaper/           # (Phase 2) Live wallpaper service
│       ├── launcher/                # (Phase 4) Custom launcher + app drawer
│       └── iconpack/                # (Phase 3) Icon pack reader/applier
├── ios/                             # iOS project (kept, not the launch target)
├── docs/                            # ← all documentation
├── src/
│   ├── app/                         # App wiring
│   │   ├── App.tsx                  # Root component
│   │   ├── providers/               # AppProviders (gesture/safe-area/theme/nav)
│   │   └── navigation/              # Root stack + bottom tabs + route types
│   ├── components/                  # Reusable themed UI (Text, Button, Card, Screen)
│   ├── design-system/               # The visual foundation
│   │   ├── tokens/                  # colors, spacing, typography, radius
│   │   ├── theme.ts                 # light/dark theme assembly + accent
│   │   ├── responsive.ts            # scaling utils + useResponsive()
│   │   ├── ThemeProvider.tsx        # provides the active theme
│   │   └── index.ts                 # barrel export
│   ├── screens/                     # One folder per feature screen
│   │   ├── home/                    # Dashboard
│   │   ├── wallpaper/               # Still wallpaper
│   │   ├── livewallpaper/           # Video/GIF wallpaper
│   │   ├── icons/                   # Icon packs / overrides
│   │   ├── launcher/                # (Phase 4) Launcher home & drawer UI
│   │   └── settings/                # Theme mode + accent
│   ├── state/                       # Zustand stores
│   ├── services/                    # Use-case orchestration (call native + store)
│   ├── native/                      # Typed bindings to Android native modules
│   ├── hooks/                       # Shared hooks
│   ├── utils/                       # Pure helpers
│   ├── assets/                      # Bundled images/fonts
│   └── types/                       # Shared TypeScript types
├── __tests__/                       # Jest tests
├── index.js                         # Entry point (gesture-handler import first)
├── babel.config.js                  # Includes react-native-worklets/plugin
├── package.json
└── tsconfig.json
```

## Conventions

- **One feature = one folder** under `src/screens`. Co-locate feature-specific
  components inside the feature folder; promote to `src/components` when shared.
- **Barrel exports** (`index.ts`) for `components`, `services`, `design-system`
  so imports stay short: `import { Button } from '../../components'`.
- **No hard-coded colors/sizes** in components — always read from the theme and
  the responsive helpers.
- **Native code is grouped by feature** under `android/.../com/themechanger/<feature>`.
