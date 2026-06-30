/**
 * IconService — application-level API for icon packs and per-app overrides.
 */
import { IconPackModule, LauncherModule } from '../native';
import { useIconStore } from '../state/iconStore';
import { IconOverride } from '../types';

export const IconService = {
  async refreshInstalledApps(includeSystem = false): Promise<void> {
    const apps = await LauncherModule.getInstalledApps(includeSystem);
    useIconStore.getState().setApps(apps);
  },

  async refreshIconPacks(): Promise<void> {
    const packs = await IconPackModule.getInstalledIconPacks();
    useIconStore.getState().setPacks(packs);
  },

  async applyPack(packageName: string): Promise<void> {
    await IconPackModule.applyIconPack(packageName);
    useIconStore.getState().setActivePack(packageName);
  },

  setOverride(override: IconOverride): void {
    useIconStore.getState().setOverride(override);
  },
};
