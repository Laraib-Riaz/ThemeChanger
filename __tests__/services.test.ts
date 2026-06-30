import { launchImageLibrary } from 'react-native-image-picker';
import RNFS from 'react-native-fs';

// Mock the native bindings layer so services can be tested without a device.
jest.mock('../src/native', () => ({
  WallpaperModule: {
    setWallpaper: jest.fn().mockResolvedValue(true),
    supportsLockScreen: jest.fn().mockResolvedValue(true),
  },
  LiveWallpaperModule: {
    applyLiveWallpaper: jest.fn().mockResolvedValue(true),
    isLiveWallpaperActive: jest.fn().mockResolvedValue(false),
  },
  IconPackModule: {
    getInstalledIconPacks: jest.fn().mockResolvedValue([{ packageName: 'p', label: 'P' }]),
    applyIconPack: jest.fn().mockResolvedValue(true),
  },
  LauncherModule: {
    getInstalledApps: jest
      .fn()
      .mockResolvedValue([{ packageName: 'com.a', label: 'A', isSystemApp: false }]),
    launchApp: jest.fn().mockResolvedValue(undefined),
    isDefaultLauncher: jest.fn().mockResolvedValue(false),
    openSetDefaultLauncher: jest.fn().mockResolvedValue(undefined),
  },
}));

import { WallpaperService, IconService, LauncherService, FileService } from '../src/services';
import { WallpaperModule, LauncherModule } from '../src/native';
import { useWallpaperStore } from '../src/state/wallpaperStore';
import { useIconStore } from '../src/state/iconStore';

const asset = {
  id: 'a',
  kind: 'image' as const,
  uri: 'file:///a.jpg',
  createdAt: 1,
};

describe('WallpaperService', () => {
  it('applies a wallpaper via native and records it in the store', async () => {
    useWallpaperStore.setState({ appliedHome: undefined, appliedLock: undefined });
    await WallpaperService.apply(asset, 'both');
    expect(WallpaperModule.setWallpaper).toHaveBeenCalledWith('file:///a.jpg', 'both');
    expect(useWallpaperStore.getState().appliedHome?.id).toBe('a');
    expect(useWallpaperStore.getState().appliedLock?.id).toBe('a');
  });
});

describe('IconService', () => {
  it('loads icon packs into the store', async () => {
    await IconService.refreshIconPacks();
    expect(useIconStore.getState().packs).toHaveLength(1);
  });
});

describe('LauncherService', () => {
  it('refreshes installed apps into the store', async () => {
    await LauncherService.refreshApps(false);
    expect(LauncherModule.getInstalledApps).toHaveBeenCalledWith(false);
    expect(useIconStore.getState().apps[0].packageName).toBe('com.a');
  });
});

describe('FileService', () => {
  beforeEach(() => jest.clearAllMocks());

  it('returns null when the user cancels', async () => {
    (launchImageLibrary as jest.Mock).mockResolvedValueOnce({ didCancel: true });
    expect(await FileService.pickMedia('image')).toBeNull();
  });

  it('copies the picked file into app storage and returns an asset', async () => {
    (launchImageLibrary as jest.Mock).mockResolvedValueOnce({
      assets: [{ uri: 'content://pick/1', type: 'image/jpeg', fileName: 'x.jpg', width: 100, height: 200 }],
    });
    const result = await FileService.pickMedia('image');
    expect(result).not.toBeNull();
    expect(result!.kind).toBe('image');
    expect(result!.uri.startsWith('file://')).toBe(true);
    expect(RNFS.copyFile).toHaveBeenCalled();
  });

  it('detects video kind from the picked type', async () => {
    (launchImageLibrary as jest.Mock).mockResolvedValueOnce({
      assets: [{ uri: 'content://pick/2', type: 'video/mp4', fileName: 'v.mp4', duration: 3 }],
    });
    const result = await FileService.pickMedia('video');
    expect(result!.kind).toBe('video');
    expect(result!.durationMs).toBe(3000);
  });
});
