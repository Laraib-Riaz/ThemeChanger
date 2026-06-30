/**
 * Color tokens — the single source of truth for all colors in the app.
 *
 * We expose a `palette` (raw colors) and two semantic color sets
 * (`lightColors` / `darkColors`) that components actually consume.
 * Never hard-code a hex value in a component — always read from the theme.
 */

export const palette = {
  // Brand / accent (the default accent — user can override at runtime)
  violet50: '#F2EEFF',
  violet100: '#E4DBFF',
  violet300: '#B7A2FF',
  violet500: '#7C5CFF',
  violet600: '#6A45F5',
  violet700: '#5A35E0',

  // Neutrals (true-black friendly for OLED)
  black: '#000000',
  ink900: '#0B0B10',
  ink800: '#14141C',
  ink700: '#1C1C26',
  ink600: '#262633',
  ink500: '#3A3A4A',
  gray400: '#6B6B80',
  gray300: '#9A9AAE',
  gray200: '#C9C9D6',
  gray100: '#E8E8F0',
  gray50: '#F5F5FA',
  white: '#FFFFFF',

  // Status
  success: '#2ECC71',
  warning: '#F1C40F',
  danger: '#FF4D6D',
} as const;

export type SemanticColors = {
  /** App background */
  background: string;
  /** Elevated surface (cards, sheets) */
  surface: string;
  /** Surface that sits above `surface` */
  surfaceAlt: string;
  /** Hairline borders / dividers */
  border: string;
  /** Primary text */
  text: string;
  /** Secondary / muted text */
  textMuted: string;
  /** Accent (buttons, highlights) — overridable by the user */
  accent: string;
  /** Text/!icon placed on top of the accent */
  onAccent: string;
  success: string;
  warning: string;
  danger: string;
};

export const lightColors: SemanticColors = {
  background: palette.gray50,
  surface: palette.white,
  surfaceAlt: palette.gray100,
  border: palette.gray200,
  text: palette.ink900,
  textMuted: palette.gray400,
  accent: palette.violet600,
  onAccent: palette.white,
  success: palette.success,
  warning: palette.warning,
  danger: palette.danger,
};

export const darkColors: SemanticColors = {
  background: palette.ink900,
  surface: palette.ink800,
  surfaceAlt: palette.ink700,
  border: palette.ink600,
  text: palette.gray50,
  textMuted: palette.gray300,
  accent: palette.violet500,
  onAccent: palette.white,
  success: palette.success,
  warning: palette.warning,
  danger: palette.danger,
};
