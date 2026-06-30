/**
 * Button — themed, responsive, with a subtle press animation.
 * Animation uses the native driver so it stays at 60fps and costs no extra
 * battery on the JS thread.
 */
import React, { useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../design-system/ThemeProvider';
import { moderateScale } from '../design-system/responsive';
import { Text } from './Text';

type Variant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  loading,
  disabled,
  fullWidth = true,
  style,
}: ButtonProps) {
  const theme = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (to: number) =>
    Animated.spring(scale, {
      toValue: to,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();

  const bg =
    variant === 'primary'
      ? theme.colors.accent
      : variant === 'secondary'
        ? theme.colors.surfaceAlt
        : 'transparent';
  const fg =
    variant === 'primary'
      ? theme.colors.onAccent
      : theme.colors.text;

  const isDisabled = disabled || loading;

  return (
    <Animated.View style={[{ transform: [{ scale }] }, fullWidth && { width: '100%' }]}>
      <Pressable
        accessibilityRole="button"
        disabled={isDisabled}
        onPressIn={() => animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        onPress={onPress}
        style={[
          {
            backgroundColor: bg,
            paddingVertical: moderateScale(14),
            paddingHorizontal: theme.spacing.xl,
            borderRadius: theme.radius.lg,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: isDisabled ? 0.5 : 1,
            borderWidth: variant === 'ghost' ? 1 : 0,
            borderColor: theme.colors.border,
          },
          style,
        ]}>
        {loading ? (
          <ActivityIndicator color={fg} />
        ) : (
          <Text weight="semibold" color={fg}>
            {label}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
}
