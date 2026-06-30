/**
 * ThemeProvider — exposes the active theme to the whole component tree.
 *
 * It reads the user's preference from the settings store (light / dark / system)
 * plus the chosen accent color, resolves the final Theme, and provides it via
 * React context. Components consume it with the `useTheme()` hook.
 */
import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme, Theme, withAccent } from './theme';
import { useSettingsStore } from '../state/settingsStore';

const ThemeContext = createContext<Theme>(darkTheme);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const mode = useSettingsStore(s => s.themeMode);
  const accent = useSettingsStore(s => s.accentColor);

  const theme = useMemo(() => {
    const resolved =
      mode === 'system' ? (system === 'dark' ? 'dark' : 'light') : mode;
    const base = resolved === 'dark' ? darkTheme : lightTheme;
    return withAccent(base, accent);
  }, [mode, system, accent]);

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

/** Access the active theme anywhere in the tree. */
export function useTheme(): Theme {
  return useContext(ThemeContext);
}
