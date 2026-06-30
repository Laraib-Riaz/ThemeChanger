/**
 * Themed, responsive Text. Reads color from the theme and scales the font
 * size with `moderateScale` so text stays legible on phones and tablets.
 */
import React from 'react';
import { Text as RNText, TextProps as RNTextProps, TextStyle } from 'react-native';
import { useTheme } from '../design-system/ThemeProvider';
import { moderateScale } from '../design-system/responsive';
import { FontSizeKey, FontWeightKey } from '../design-system/tokens/typography';

type Variant = 'display' | 'title' | 'heading' | 'body' | 'caption';

const VARIANT_MAP: Record<Variant, { size: FontSizeKey; weight: FontWeightKey }> = {
  display: { size: 'display', weight: 'bold' },
  title: { size: 'xxl', weight: 'bold' },
  heading: { size: 'lg', weight: 'semibold' },
  body: { size: 'md', weight: 'regular' },
  caption: { size: 'sm', weight: 'regular' },
};

export type AppTextProps = RNTextProps & {
  variant?: Variant;
  color?: string;
  muted?: boolean;
  weight?: FontWeightKey;
  align?: TextStyle['textAlign'];
};

export function Text({
  variant = 'body',
  color,
  muted,
  weight,
  align,
  style,
  ...rest
}: AppTextProps) {
  const theme = useTheme();
  const v = VARIANT_MAP[variant];
  const resolvedColor = color ?? (muted ? theme.colors.textMuted : theme.colors.text);

  return (
    <RNText
      style={[
        {
          color: resolvedColor,
          fontSize: moderateScale(theme.typography.size[v.size]),
          fontWeight: theme.typography.weight[weight ?? v.weight] as TextStyle['fontWeight'],
          fontFamily: theme.typography.fontFamily,
          textAlign: align,
        },
        style,
      ]}
      {...rest}
    />
  );
}
