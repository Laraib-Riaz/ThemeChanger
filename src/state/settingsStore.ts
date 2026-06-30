/**
 * Settings store — app-wide preferences (theme mode, accent color, etc.).
 * Persisted to MMKV so choices survive restarts.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { zustandStorage } from './storage';

export type ThemeMode = 'light' | 'dark' | 'system';

type SettingsState = {
  themeMode: ThemeMode;
  /** Optional accent override; undefined = use theme default. */
  accentColor?: string;
  /** Whether the user finished onboarding. */
  onboarded: boolean;

  setThemeMode: (mode: ThemeMode) => void;
  setAccentColor: (color?: string) => void;
  setOnboarded: (value: boolean) => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    set => ({
      themeMode: 'system',
      accentColor: undefined,
      onboarded: false,

      setThemeMode: themeMode => set({ themeMode }),
      setAccentColor: accentColor => set({ accentColor }),
      setOnboarded: onboarded => set({ onboarded }),
    }),
    {
      name: 'settings',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
