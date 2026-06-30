/**
 * Native module bindings.
 *
 * Each Android native module (built in later phases under
 * android/.../{wallpaper,livewallpaper,launcher,iconpack}) is surfaced here
 * with a typed interface. Until a module exists, `optionalModule` returns a
 * stub that throws a clear "not implemented yet" error — so the JS app always
 * runs and you get a readable message instead of a crash.
 *
 * See docs/NATIVE_MODULES.md for the contract each module must fulfill.
 */
import { NativeModules, Platform } from 'react-native';
import { InstalledApp, IconPack, WallpaperTarget } from '../types';

function optionalModule<T extends object>(name: string): T {
  const mod = (NativeModules as Record<string, unknown>)[name];
  if (mod) return mod as T;

  // Stub: every method rejects with an explanatory error.
  return new Proxy(
    {},
    {
      get: (_t, method) => () =>
        Promise.reject(
          new Error(
            `Native module "${name}.${String(method)}" is not available yet ` +
              `(platform: ${Platform.OS}). It is implemented in a later phase — ` +
              `see docs/NATIVE_MODULES.md and docs/ROADMAP.md.`,
          ),
        ),
    },
  ) as T;
}

/** Sets still images as home / lock wallpaper. (Phase 1) */
export interface WallpaperNativeModule {
  setWallpaper(uri: string, target: WallpaperTarget): Promise<boolean>;
  /** Whether the device supports setting the lock-screen separately. */
  supportsLockScreen(): Promise<boolean>;
}

/** Registers and applies a video/GIF live wallpaper. (Phase 2) */
export interface LiveWallpaperNativeModule {
  /** Stages a media file and opens the system live-wallpaper chooser. */
  applyLiveWallpaper(uri: string): Promise<boolean>;
  isLiveWallpaperActive(): Promise<boolean>;
}

/** Reads icon packs and applies themed icons. (Phase 3) */
export interface IconPackNativeModule {
  getInstalledIconPacks(): Promise<IconPack[]>;
  applyIconPack(packageName: string): Promise<boolean>;
}

/** Launcher / app-drawer operations. (Phase 4) */
export interface LauncherNativeModule {
  getInstalledApps(includeSystem: boolean): Promise<InstalledApp[]>;
  launchApp(packageName: string): Promise<void>;
  isDefaultLauncher(): Promise<boolean>;
  openSetDefaultLauncher(): Promise<void>;
}

export const WallpaperModule =
  optionalModule<WallpaperNativeModule>('WallpaperModule');
export const LiveWallpaperModule = optionalModule<LiveWallpaperNativeModule>(
  'LiveWallpaperModule',
);
export const IconPackModule =
  optionalModule<IconPackNativeModule>('IconPackModule');
export const LauncherModule =
  optionalModule<LauncherNativeModule>('LauncherModule');
