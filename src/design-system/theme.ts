/**
 * Theme assembly. A `Theme` bundles all tokens for one appearance (light/dark).
 * The accent color can be overridden at runtime by the user.
 */
import { darkColors, lightColors, SemanticColors } from './tokens/colors';
import { spacing } from './tokens/spacing';
import { typography } from './tokens/typography';
import { radius, elevation } from './tokens/radius';

export type Theme = {
  mode: 'light' | 'dark';
  colors: SemanticColors;
  spacing: typeof spacing;
  typography: typeof typography;
  radius: typeof radius;
  elevation: typeof elevation;
};

export const lightTheme: Theme = {
  mode: 'light',
  colors: lightColors,
  spacing,
  typography,
  radius,
  elevation,
};

export const darkTheme: Theme = {
  mode: 'dark',
  colors: darkColors,
  spacing,
  typography,
  radius,
  elevation,
};

/** Build a theme with a user-chosen accent color applied on top. */
export function withAccent(theme: Theme, accent?: string): Theme {
  if (!accent) return theme;
  return { ...theme, colors: { ...theme.colors, accent } };
}
