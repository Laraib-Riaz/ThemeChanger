/** Convenience hook: returns just the active color set from the theme. */
import { useTheme } from '../design-system/ThemeProvider';

export function useThemeColors() {
  return useTheme().colors;
}
