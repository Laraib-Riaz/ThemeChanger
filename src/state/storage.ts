/**
 * Persistent storage backed by MMKV (fast, synchronous, native).
 * Exposes a Zustand `persist`-compatible StateStorage adapter so stores can
 * survive app restarts.
 */
import { createMMKV } from 'react-native-mmkv';
import { StateStorage } from 'zustand/middleware';

// MMKV v4 (nitro) creates instances via the factory function.
export const mmkv = createMMKV({ id: 'theme-studio' });

export const zustandStorage: StateStorage = {
  getItem: name => {
    const value = mmkv.getString(name);
    return value ?? null;
  },
  setItem: (name, value) => {
    mmkv.set(name, value);
  },
  removeItem: name => {
    mmkv.remove(name);
  },
};
