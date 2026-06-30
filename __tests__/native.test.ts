import { WallpaperModule } from '../src/native';

describe('native bindings fallback', () => {
  it('rejects with a clear message when the native module is absent', async () => {
    // In the Jest (Node) environment the Android native modules are not present,
    // so the typed wrapper should surface a readable "not available" error
    // instead of crashing.
    await expect(WallpaperModule.setWallpaper('file:///x.jpg', 'home')).rejects.toThrow(
      /not available yet/i,
    );
  });
});
