/**
 * Screen — a safe-area-aware page container with the themed background.
 * Use as the root of every screen so padding/insets are consistent and the
 * status bar matches the theme on all devices.
 */
import React from 'react';
import { ScrollView, StatusBar, StyleProp, View, ViewStyle } from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { useTheme } from '../design-system/ThemeProvider';

type ScreenProps = {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
};

export function Screen({
  children,
  scroll = false,
  padded = true,
  edges = ['top', 'bottom'],
  style,
  contentStyle,
}: ScreenProps) {
  const theme = useTheme();
  const pad = padded ? theme.spacing.lg : 0;

  const inner = scroll ? (
    <ScrollView
      contentContainerStyle={[{ padding: pad, flexGrow: 1 }, contentStyle]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  ) : (
    <View style={[{ flex: 1, padding: pad }, contentStyle]}>{children}</View>
  );

  return (
    <SafeAreaView
      edges={edges}
      style={[{ flex: 1, backgroundColor: theme.colors.background }, style]}>
      <StatusBar
        barStyle={theme.mode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />
      {inner}
    </SafeAreaView>
  );
}
