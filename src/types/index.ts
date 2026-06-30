/** Shared domain types used across stores, services and screens. */

/** A piece of media the user can use as a wallpaper. */
export type MediaKind = 'image' | 'gif' | 'video';

export type MediaAsset = {
  id: string;
  kind: MediaKind;
  /** Local file URI (file://...) or bundled asset. */
  uri: string;
  /** Optional thumbnail URI for fast grid rendering. */
  thumbnailUri?: string;
  width?: number;
  height?: number;
  /** Bytes, when known. */
  size?: number;
  /** Milliseconds, for video. */
  durationMs?: number;
  createdAt: number;
};

/** Where a wallpaper should be applied. */
export type WallpaperTarget = 'home' | 'lock' | 'both';

/** An installed app discovered by the launcher module. */
export type InstalledApp = {
  packageName: string;
  label: string;
  /** Base64 PNG of the app's current icon, or a file URI. */
  icon?: string;
  isSystemApp: boolean;
};

/** An icon pack installed on the device. */
export type IconPack = {
  packageName: string;
  label: string;
  previewIcons?: string[];
};

/** A user override mapping one app to a custom icon. */
export type IconOverride = {
  packageName: string;
  /** File URI of the custom icon image. */
  iconUri: string;
  /** Optional label override shown under the icon. */
  label?: string;
};
