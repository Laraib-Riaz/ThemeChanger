/** Corner radius scale (dp). */
export const radius = {
  none: 0,
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export type RadiusKey = keyof typeof radius;

/** Elevation / shadow presets (Android uses `elevation`). */
export const elevation = {
  none: 0,
  low: 2,
  medium: 6,
  high: 12,
} as const;
