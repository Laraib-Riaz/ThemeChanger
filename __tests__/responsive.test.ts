import { compute, breakpoints } from '../src/design-system/responsive';

const baseline = { width: 390, height: 844, scale: 2, fontScale: 1 };
const tablet = { width: 834, height: 1112, scale: 2, fontScale: 1 };

describe('responsive.compute', () => {
  it('scales 1:1 at the baseline width', () => {
    const r = compute(baseline as any);
    expect(r.scale(100)).toBe(100);
    expect(r.deviceClass).toBe('phone');
    expect(r.isTablet).toBe(false);
  });

  it('moderateScale grows more gently than scale on large screens', () => {
    const r = compute(tablet as any);
    expect(r.scale(100)).toBeGreaterThan(100);
    // dampened: moderate < full scale
    expect(r.moderateScale(100)).toBeLessThan(r.scale(100));
    expect(r.moderateScale(100)).toBeGreaterThan(100);
  });

  it('classifies tablets and orientation correctly', () => {
    const r = compute(tablet as any);
    expect(r.isTablet).toBe(true);
    expect(r.deviceClass).toBe('tablet');
    expect(r.isLandscape).toBe(false);

    const landscape = compute({ ...baseline, width: 844, height: 390 } as any);
    expect(landscape.isLandscape).toBe(true);
  });

  it('exposes ordered breakpoints', () => {
    expect(breakpoints.phone).toBeLessThan(breakpoints.tablet);
    expect(breakpoints.tablet).toBeLessThan(breakpoints.largeTablet);
  });
});
