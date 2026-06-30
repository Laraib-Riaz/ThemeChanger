import { useSettingsStore } from '../src/state/settingsStore';
import { useWallpaperStore } from '../src/state/wallpaperStore';
import { useIconStore } from '../src/state/iconStore';
import { MediaAsset } from '../src/types';

const asset = (id: string): MediaAsset => ({
  id,
  kind: 'image',
  uri: `file:///${id}.jpg`,
  createdAt: 1,
});

describe('settingsStore', () => {
  it('updates theme mode and accent color', () => {
    useSettingsStore.getState().setThemeMode('dark');
    expect(useSettingsStore.getState().themeMode).toBe('dark');
    useSettingsStore.getState().setAccentColor('#abcdef');
    expect(useSettingsStore.getState().accentColor).toBe('#abcdef');
  });
});

describe('wallpaperStore', () => {
  beforeEach(() => {
    useWallpaperStore.setState({ library: [], appliedHome: undefined, appliedLock: undefined });
  });

  it('adds to library and de-duplicates by id', () => {
    const a = asset('a');
    useWallpaperStore.getState().addToLibrary(a);
    useWallpaperStore.getState().addToLibrary(a);
    expect(useWallpaperStore.getState().library).toHaveLength(1);
  });

  it('marks applied for home, lock and both', () => {
    const a = asset('a');
    const b = asset('b');
    useWallpaperStore.getState().markApplied(a, 'home');
    expect(useWallpaperStore.getState().appliedHome?.id).toBe('a');
    expect(useWallpaperStore.getState().appliedLock).toBeUndefined();

    useWallpaperStore.getState().markApplied(b, 'both');
    expect(useWallpaperStore.getState().appliedHome?.id).toBe('b');
    expect(useWallpaperStore.getState().appliedLock?.id).toBe('b');
  });
});

describe('iconStore', () => {
  beforeEach(() => {
    useIconStore.setState({ overrides: {}, activePack: undefined });
  });

  it('sets and clears per-app overrides', () => {
    useIconStore.getState().setOverride({ packageName: 'com.x', iconUri: 'file:///i.png' });
    expect(useIconStore.getState().overrides['com.x']).toBeDefined();
    useIconStore.getState().clearOverride('com.x');
    expect(useIconStore.getState().overrides['com.x']).toBeUndefined();
  });

  it('tracks the active pack', () => {
    useIconStore.getState().setActivePack('com.pack');
    expect(useIconStore.getState().activePack).toBe('com.pack');
  });
});
