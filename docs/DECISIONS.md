# Technical Decisions

Short record of *why* the stack looks the way it does.

| Decision | Choice | Why | Alternatives considered |
|----------|--------|-----|-------------------------|
| Framework flavor | **Bare React Native CLI** | Needs deep native Android: `WallpaperManager`, `WallpaperService`, a launcher Activity. Managed Expo can't ship these cleanly. | Expo managed (too restrictive), Expo prebuild (extra layer for no gain here) |
| Language | **TypeScript** | Type-safe stores/services/native contracts; scales. | Plain JS |
| Navigation | **React Navigation v7** | De-facto standard, native-stack performance, good theming hook. | react-native-navigation |
| State | **Zustand** | Tiny, hook-based, no boilerplate; easy `persist` later. | Redux Toolkit (heavier), Context only (re-render issues) |
| Persistence | **MMKV v4** (implemented) | Fastest KV store on RN; simple Zustand `persist` adapter. v4 is nitro-based (`createMMKV`, requires new architecture). | AsyncStorage (slower), SQLite (overkill for KV) |
| Animations | **Reanimated 4 + Gesture Handler** | 60fps off the JS thread → smoothness requirement. | Animated API only (limited) |
| Media | **react-native-video**, **image-picker**, **rnfs** (per phase) | Mature, well-maintained. | Custom native pickers |
| Styling | **Custom token-based design system** | Full control over "modern" look + trivial light/dark + accent. | UI kit (generic look, fights theming) |
| Backend | **None (on-device)** | Requirement: free, no server. All media/state local. | Firebase/Supabase (not needed yet) |
| Platform | **Android-first, iOS scaffolding kept** | Device-changing features are Android-only; iOS retained for future. | Android-only repo (harder to add iOS later) |

## Notable constraints baked into the design

- **Icons system-wide ⇒ launcher.** Android only lets a home-screen launcher
  repaint all icons, so the app *is* a launcher (Phase 4). This is the single
  biggest architectural commitment.
- **Live wallpaper ⇒ strict performance rules.** See
  [PERFORMANCE.md](./PERFORMANCE.md). Battery/heat is a feature requirement, not
  an afterthought.
- **No silent OS changes.** Live wallpaper and default-launcher both require a
  system confirmation dialog by design — the app routes the user there.

## Build gotcha: autolinking needs direct dependencies

RN autolinking only links packages listed as **direct** dependencies in
`package.json`. Two libraries arrive transitively but their Gradle subprojects
must be linked, so they were added explicitly:

- `react-native-nitro-modules` — required by `react-native-mmkv` v4.
- `react-native-worklets` — required by `react-native-reanimated` v4.

If a native build ever says `Project with path ':react-native-X' could not be
found`, add that package as a direct dependency. See
[SETUP.md](./SETUP.md#troubleshooting).

## Revisit later

- TurboModules/JSI for native modules if call volume grows (classic bridge is
  fine for now).
- FlashList over FlatList for very large app drawers.
- Bundling a custom font (currently platform default).
