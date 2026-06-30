/**
 * Icon store — installed apps, available icon packs, the active pack, and
 * per-app custom icon overrides. The active pack + overrides are persisted;
 * the live `apps` list is re-fetched from the device each launch.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { zustandStorage } from './storage';
import { IconOverride, IconPack, InstalledApp } from '../types';

type IconState = {
  apps: InstalledApp[];
  packs: IconPack[];
  activePack?: string; // packageName of applied icon pack
  overrides: Record<string, IconOverride>; // keyed by app packageName

  setApps: (apps: InstalledApp[]) => void;
  setPacks: (packs: IconPack[]) => void;
  setActivePack: (packageName?: string) => void;
  setOverride: (override: IconOverride) => void;
  clearOverride: (packageName: string) => void;
};

export const useIconStore = create<IconState>()(
  persist(
    set => ({
      apps: [],
      packs: [],
      activePack: undefined,
      overrides: {},

      setApps: apps => set({ apps }),
      setPacks: packs => set({ packs }),
      setActivePack: activePack => set({ activePack }),
      setOverride: override =>
        set(s => ({
          overrides: { ...s.overrides, [override.packageName]: override },
        })),
      clearOverride: packageName =>
        set(s => {
          const next = { ...s.overrides };
          delete next[packageName];
          return { overrides: next };
        }),
    }),
    {
      name: 'icons',
      storage: createJSONStorage(() => zustandStorage),
      // Don't persist the volatile `apps`/`packs` lists (re-fetched each launch)
      // — keep only the user's choices. Functions are dropped by JSON anyway.
      partialize: state => ({ ...state, apps: [], packs: [] }),
    },
  ),
);
