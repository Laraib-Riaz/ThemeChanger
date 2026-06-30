# Setup & Run (Windows / Android)

## Prerequisites

| Tool | Version | Notes |
|------|---------|-------|
| Node.js | ≥ 22.11 | You have v24 ✔ |
| JDK | 17 | You have Temurin/Microsoft 17 ✔ |
| Android Studio | latest | For SDK, emulator, platform tools |
| Android SDK | API 34/35 | Install via Android Studio SDK Manager |
| A device or emulator | Android 8+ (API 26+) | Live wallpaper needs a real device for best testing |

### Environment variables (Windows)

Make sure these are set (System → Environment Variables):

```
ANDROID_HOME = C:\Users\<you>\AppData\Local\Android\Sdk
Path += %ANDROID_HOME%\platform-tools
Path += %ANDROID_HOME%\emulator
```

Verify:

```powershell
adb --version
java -version      # should print 17
node --version
```

## Install

```bash
cd ThemeChanger
npm install
```

## Run (development)

```bash
# Terminal 1 — start the Metro bundler
npm start

# Terminal 2 — build the debug APK and install on the running device/emulator
npm run android
```

To pick a specific device:

```bash
adb devices
npx react-native run-android --deviceId <id>
```

## Common commands

```bash
npm run lint          # ESLint
npx tsc --noEmit      # TypeScript typecheck
npm test              # Jest
```

## Build a release APK

```bash
cd android
./gradlew assembleRelease      # Windows: gradlew.bat assembleRelease
# output: android/app/build/outputs/apk/release/app-release.apk
```

Signing config goes in `android/app/build.gradle` + `~/.gradle/gradle.properties`
(don't commit the keystore). See the Android docs for generating a keystore.

## Troubleshooting

- **Metro cache issues:** `npm start -- --reset-cache`
- **Build fails after adding a native lib:** rebuild (`npm run android`), since
  autolinking changes require a fresh native build.
- **Reanimated errors:** ensure `react-native-worklets/plugin` is the **last**
  plugin in `babel.config.js`, then reset the Metro cache.
- **Gradle daemon weirdness:** `cd android && ./gradlew --stop` then rebuild.
