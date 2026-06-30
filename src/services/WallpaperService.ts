/**
 * WallpaperService — application-level API for still wallpapers.
 * Screens call this; it coordinates the native module and the store.
 */
import { WallpaperModule } from '../native';
import { useWallpaperStore } from '../state/wallpaperStore';
import { MediaAsset, WallpaperTarget } from '../types';

export const WallpaperService = {
  async apply(asset: MediaAsset, target: WallpaperTarget): Promise<void> {
    await WallpaperModule.setWallpaper(asset.uri, target);
    useWallpaperStore.getState().markApplied(asset, target);
  },

  supportsLockScreen(): Promise<boolean> {
    return WallpaperModule.supportsLockScreen();
  },
};
