# Folder Structure

```
ThemeChanger/
├── android/                         # Native Android project (Gradle)
│   └── app/src/main/java/com/themechanger/
│       ├── MainActivity.kt          # Also declares HOME (launcher) intent-filter
│       ├── MainApplication.kt       # Registers ThemePackage
│       └── theme/                   # Theme Studio native modules (implemented)
│           ├── WallpaperModule.kt        # set home/lock/both still wallpaper
│           ├── LiveWallpaperModule.kt    # apply video live wallpaper
│           ├── ThemeWallpaperService.kt  # live wallpaper engine (battery-safe)
│           ├── LiveWallpaperStore.kt      # persists live wallpaper source
│           ├── IconPackModule.kt         # detect/apply icon packs
│           ├── LauncherModule.kt         # list/launch apps, default-launcher flow
│           └── ThemePackage.kt           # ReactPackage registering all modules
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
│   │   ├── responsive.ts            # scaling utils + useResponsive() + compute()
│   │   ├── ThemeProvider.tsx        # provides the active theme
│   │   └── index.ts                 # barrel export
│   ├── screens/                     # One folder per feature screen
│   │   ├── home/                    # Dashboard
│   │   ├── wallpaper/               # Still wallpaper (pick, preview, apply)
│   │   ├── livewallpaper/           # Video wallpaper (pick, preview, apply)
│   │   ├── icons/                   # Icon packs / overrides
│   │   ├── launcher/                # App drawer + default-launcher flow
│   │   └── settings/                # Theme mode + accent
│   ├── state/                       # Zustand stores (MMKV-persisted)
│   │   ├── storage.ts               # MMKV instance + Zustand persist adapter
│   │   ├── settingsStore.ts         # theme mode, accent, onboarding
│   │   ├── wallpaperStore.ts        # media library + applied wallpapers
│   │   └── iconStore.ts             # apps, packs, active pack, overrides
│   ├── services/                    # Use-case orchestration (call native + store)
│   │   │                            #   Wallpaper · LiveWallpaper · Icon ·
│   │   │                            #   Launcher · File
│   ├── native/                      # Typed bindings to Android native modules
│   ├── hooks/                       # Shared hooks (e.g. useThemeColors)
│   ├── utils/                       # Pure helpers (e.g. id)
│   ├── assets/                      # Bundled images/fonts
│   └── types/                       # Shared TypeScript types
├── __tests__/                       # Jest tests (theme, responsive, stores,
│                                    #   services, native, components)
├── index.js                         # Entry point (gesture-handler import first)
├── jest.config.js                   # @react-native/jest-preset + setup
├── jest.setup.js                    # Mocks: mmkv, image-picker, fs, video, gh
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
- **Native code is grouped** under `android/.../com/themechanger/theme/`, one
  Kotlin file per module, all registered through `ThemePackage`.
