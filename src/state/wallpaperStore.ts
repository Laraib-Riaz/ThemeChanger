/**
 * Wallpaper store — the user's library of wallpaper media and the currently
 * applied selections. Persisted to MMKV.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { zustandStorage } from './storage';
import { MediaAsset, WallpaperTarget } from '../types';

type WallpaperState = {
  library: MediaAsset[];
  appliedHome?: MediaAsset;
  appliedLock?: MediaAsset;

  addToLibrary: (asset: MediaAsset) => void;
  removeFromLibrary: (id: string) => void;
  markApplied: (asset: MediaAsset, target: WallpaperTarget) => void;
};

export const useWallpaperStore = create<WallpaperState>()(
  persist(
    set => ({
      library: [],
      appliedHome: undefined,
      appliedLock: undefined,

      addToLibrary: asset =>
        set(s => ({
          library: [asset, ...s.library.filter(a => a.id !== asset.id)],
        })),

      removeFromLibrary: id =>
        set(s => ({ library: s.library.filter(a => a.id !== id) })),

      markApplied: (asset, target) =>
        set(() => {
          const patch: Partial<WallpaperState> = {};
          if (target === 'home' || target === 'both') patch.appliedHome = asset;
          if (target === 'lock' || target === 'both') patch.appliedLock = asset;
          return patch;
        }),
    }),
    {
      name: 'wallpaper',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
