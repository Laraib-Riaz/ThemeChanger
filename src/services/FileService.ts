/**
 * FileService — pick media from the gallery and copy it into app storage.
 *
 * Picked media is copied into the app's document directory so it survives even
 * if the user deletes the original (wallpaper sources must stay available).
 */
import { launchImageLibrary, MediaType } from 'react-native-image-picker';
import RNFS from 'react-native-fs';
import { MediaAsset, MediaKind } from '../types';
import { createId } from '../utils/id';

const MEDIA_DIR = `${RNFS.DocumentDirectoryPath}/media`;

async function ensureDir() {
  const exists = await RNFS.exists(MEDIA_DIR);
  if (!exists) await RNFS.mkdir(MEDIA_DIR);
}

function kindFromType(type?: string, fallback: MediaKind = 'image'): MediaKind {
  if (!type) return fallback;
  if (type.includes('gif')) return 'gif';
  if (type.startsWith('video')) return 'video';
  return 'image';
}

function pickerMediaType(kind?: MediaKind): MediaType {
  if (kind === 'video') return 'video';
  if (kind === 'image' || kind === 'gif') return 'photo';
  return 'mixed';
}

export const FileService = {
  /** Pick media from the device gallery and copy it into app storage. */
  async pickMedia(kind?: MediaKind): Promise<MediaAsset | null> {
    const result = await launchImageLibrary({
      mediaType: pickerMediaType(kind),
      selectionLimit: 1,
      includeExtra: true,
    });

    if (result.didCancel) return null;
    if (result.errorCode) {
      throw new Error(result.errorMessage ?? `Picker error: ${result.errorCode}`);
    }
    const picked = result.assets?.[0];
    if (!picked?.uri) return null;

    await ensureDir();
    const now = Date.now();
    const resolvedKind = kindFromType(picked.type, kind ?? 'image');
    const ext = picked.fileName?.split('.').pop() ?? (resolvedKind === 'video' ? 'mp4' : 'jpg');
    const id = createId('asset', now);
    const dest = `${MEDIA_DIR}/${id}.${ext}`;

    await RNFS.copyFile(picked.uri, dest);

    return {
      id,
      kind: resolvedKind,
      uri: `file://${dest}`,
      width: picked.width,
      height: picked.height,
      size: picked.fileSize,
      durationMs: picked.duration ? Math.round(picked.duration * 1000) : undefined,
      createdAt: now,
    };
  },

  /** Build a MediaAsset from a known URI (used by tests / seeds). */
  fromUri(uri: string, kind: MediaKind, createdAt: number): MediaAsset {
    return { id: createId('asset', createdAt), uri, kind, createdAt };
  },

  /** Remove a copied media file from app storage (best-effort). */
  async deleteMedia(uri: string): Promise<void> {
    const path = uri.replace('file://', '');
    if (await RNFS.exists(path)) await RNFS.unlink(path);
  },
};
