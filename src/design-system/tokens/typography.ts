/**
 * Typography scale. Font weights map to the platform default font.
 * Swap `fontFamily` here once a custom font is bundled.
 */
export const typography = {
  fontFamily: undefined as string | undefined, // platform default for now

  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    display: 34,
  },

  weight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },
} as const;

export type FontSizeKey = keyof typeof typography.size;
export type FontWeightKey = keyof typeof typography.weight;
