import { lightTheme, darkTheme, withAccent } from '../src/design-system/theme';

describe('theme', () => {
  it('light and dark themes expose all required semantic colors', () => {
    const required = [
      'background',
      'surface',
      'surfaceAlt',
      'border',
      'text',
      'textMuted',
      'accent',
      'onAccent',
    ] as const;
    for (const key of required) {
      expect(typeof lightTheme.colors[key]).toBe('string');
      expect(typeof darkTheme.colors[key]).toBe('string');
    }
  });

  it('has distinct light/dark backgrounds', () => {
    expect(lightTheme.colors.background).not.toBe(darkTheme.colors.background);
    expect(lightTheme.mode).toBe('light');
    expect(darkTheme.mode).toBe('dark');
  });

  it('withAccent overrides only the accent color', () => {
    const themed = withAccent(darkTheme, '#123456');
    expect(themed.colors.accent).toBe('#123456');
    expect(themed.colors.background).toBe(darkTheme.colors.background);
  });

  it('withAccent is a no-op when no accent given', () => {
    expect(withAccent(lightTheme, undefined)).toBe(lightTheme);
  });
});
