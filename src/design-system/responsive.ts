/**
 * Responsive scaling utilities.
 *
 * Designs are authored against a 390 x 844 baseline (a typical modern phone).
 * These helpers scale dimensions proportionally so the UI looks right on
 * small phones, large phones, and tablets.
 *
 * - scale(n)          → scales by screen WIDTH  (use for horizontal sizes, font widths)
 * - verticalScale(n)  → scales by screen HEIGHT (use for vertical sizes)
 * - moderateScale(n)  → scales gently (good default for font sizes & padding)
 * - useResponsive()   → live values that update on rotation / split-screen
 */
import { Dimensions, PixelRatio, ScaledSize } from 'react-native';
import { useEffect, useMemo, useState } from 'react';

const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

/** Breakpoints (dp width) for adapting layout (e.g. tablet grids). */
export const breakpoints = {
  phone: 0,
  largePhone: 430,
  tablet: 600,
  largeTablet: 900,
} as const;

export type DeviceClass = keyof typeof breakpoints;

function classify(width: number): DeviceClass {
  if (width >= breakpoints.largeTablet) return 'largeTablet';
  if (width >= breakpoints.tablet) return 'tablet';
  if (width >= breakpoints.largePhone) return 'largePhone';
  return 'phone';
}

/** Pure computation of responsive values for a given window size. Exported for testing. */
export function compute(size: ScaledSize) {
  const { width, height } = size;
  const shortest = Math.min(width, height);
  const longest = Math.max(width, height);

  const scale = (n: number) => (shortest / BASE_WIDTH) * n;
  const verticalScale = (n: number) => (longest / BASE_HEIGHT) * n;
  // moderateScale dampens the scaling so text doesn't get huge on tablets.
  const moderateScale = (n: number, factor = 0.5) =>
    n + (scale(n) - n) * factor;

  return {
    width,
    height,
    isLandscape: width > height,
    deviceClass: classify(width),
    isTablet: width >= breakpoints.tablet,
    scale: (n: number) => Math.round(PixelRatio.roundToNearestPixel(scale(n))),
    verticalScale: (n: number) =>
      Math.round(PixelRatio.roundToNearestPixel(verticalScale(n))),
    moderateScale: (n: number, factor?: number) =>
      Math.round(PixelRatio.roundToNearestPixel(moderateScale(n, factor))),
  };
}

// Static helpers (computed once at import; fine for one-off styles).
const initial = compute(Dimensions.get('window'));
export const scale = initial.scale;
export const verticalScale = initial.verticalScale;
export const moderateScale = initial.moderateScale;

/**
 * Hook returning live responsive values. Re-renders on rotation, font-scale
 * change, or entering split-screen — so layouts stay correct on every device.
 */
export function useResponsive() {
  const [size, setSize] = useState(() => Dimensions.get('window'));

  useEffect(() => {
    const sub = Dimensions.addEventListener('change', ({ window }) =>
      setSize(window),
    );
    return () => sub.remove();
  }, []);

  return useMemo(() => compute(size), [size]);
}
