# Testing

## Automated (run on every change)

| Check | Command | What it proves |
|-------|---------|----------------|
| Types | `npx tsc --noEmit` | No type errors across the whole app |
| Lint | `npx eslint .` | Style/quality rules (0 errors) |
| Unit tests | `npm test` | Store/service/theme/responsive logic + component render |
| JS bundle | `npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output /tmp/b.js --assets-dest /tmp/a` | All imports resolve & babel/reanimated compile |
| Native compile | `cd android && ./gradlew :app:compileDebugKotlin` | The Kotlin native modules compile |

### Unit test suite (`__tests__/`)

Native modules and native-only libraries are **mocked** in `jest.setup.js`
(MMKV → in-memory, image-picker, fs, video, gesture-handler), so tests run on
Node without a device.

- `theme.test.ts` — light/dark tokens, `withAccent`.
- `responsive.test.ts` — `compute()` scaling, device classification, breakpoints.
- `stores.test.ts` — settings/wallpaper/icon store behavior.
- `services.test.ts` — Wallpaper/Icon/Launcher/File services against mocked native.
- `native.test.ts` — the native-binding fallback rejects clearly when absent.
- `components.test.tsx` — Button/Text render under the ThemeProvider.

## Manual (needs a real device / emulator)

These exercise OS-level behavior that unit tests can't:

1. **Still wallpaper** — Wallpaper tab → Pick a photo → Set Home/Lock/Both →
   confirm the device wallpaper changed.
2. **Live wallpaper** — Live tab → Pick a video → Set as live wallpaper →
   confirm the system chooser appears and the wallpaper animates; lock the phone
   and confirm playback pauses (battery check).
3. **Icon packs** — Icons tab → Scan → confirm installed packs list; Apply one.
4. **Launcher** — Icons tab → Open App Drawer → confirm installed apps list and
   launching works; "Set as default launcher" opens the system Home settings;
   after setting default, press Home and confirm the app appears.
5. **Theme** — Settings → toggle Light/Dark/System and accent color; confirm the
   whole UI re-themes instantly.
6. **Responsiveness** — run on a small phone, large phone, and a tablet (and
   rotate) to confirm layouts adapt.

### How to run on a device

```bash
npm start            # terminal 1
npm run android      # terminal 2 (device/emulator connected)
```
