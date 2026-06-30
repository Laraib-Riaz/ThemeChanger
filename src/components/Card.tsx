/**
 * Card — themed elevated surface used to group content.
 */
import React from 'react';
import { Pressable, StyleProp, View, ViewStyle } from 'react-native';
import { useTheme } from '../design-system/ThemeProvider';

type CardProps = {
  children: React.ReactNode;
  onPress?: () => void;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Card({ children, onPress, padded = true, style }: CardProps) {
  const theme = useTheme();

  const content = (
    <View
      style={[
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.lg,
          borderWidth: 1,
          borderColor: theme.colors.border,
          padding: padded ? theme.spacing.lg : 0,
          elevation: theme.elevation.low,
        },
        style,
      ]}>
      {children}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} android_ripple={{ color: theme.colors.surfaceAlt }}>
        {content}
      </Pressable>
    );
  }
  return content;
}
