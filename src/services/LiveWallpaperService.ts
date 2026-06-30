/**
 * LiveWallpaperService — application-level API for video/GIF live wallpapers.
 */
import { LiveWallpaperModule } from '../native';
import { MediaAsset } from '../types';

export const LiveWallpaperService = {
  /** Stage the media and open the system live-wallpaper chooser. */
  async apply(asset: MediaAsset): Promise<void> {
    await LiveWallpaperModule.applyLiveWallpaper(asset.uri);
  },

  isActive(): Promise<boolean> {
    return LiveWallpaperModule.isLiveWallpaperActive();
  },
};
