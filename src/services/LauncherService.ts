/**
 * LauncherService — app-drawer / launcher operations.
 */
import { LauncherModule } from '../native';
import { useIconStore } from '../state/iconStore';

export const LauncherService = {
  async refreshApps(includeSystem = false): Promise<void> {
    const apps = await LauncherModule.getInstalledApps(includeSystem);
    useIconStore.getState().setApps(apps);
  },

  launch(packageName: string): Promise<void> {
    return LauncherModule.launchApp(packageName);
  },

  isDefaultLauncher(): Promise<boolean> {
    return LauncherModule.isDefaultLauncher();
  },

  openSetDefaultLauncher(): Promise<void> {
    return LauncherModule.openSetDefaultLauncher();
  },
};
