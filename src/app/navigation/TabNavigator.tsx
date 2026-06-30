/**
 * Bottom tab navigator — the app's primary navigation.
 * Tab bar is themed (adapts to light/dark) and uses the accent color for the
 * active tab.
 */
import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TabParamList } from './types';
import { useTheme } from '../../design-system/ThemeProvider';
import { Text } from '../../components/Text';

import { HomeScreen } from '../../screens/home/HomeScreen';
import { WallpaperScreen } from '../../screens/wallpaper/WallpaperScreen';
import { LiveWallpaperScreen } from '../../screens/livewallpaper/LiveWallpaperScreen';
import { IconsScreen } from '../../screens/icons/IconsScreen';
import { SettingsScreen } from '../../screens/settings/SettingsScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const ICONS: Record<keyof TabParamList, string> = {
  Home: '🏠',
  Wallpaper: '🖼️',
  Live: '🎞️',
  Icons: '✨',
  Settings: '⚙️',
};

export function TabNavigator() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          height: Platform.OS === 'android' ? 64 : 84,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ color }) => (
          <Text style={{ fontSize: 20, color }}>{ICONS[route.name]}</Text>
        ),
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Wallpaper" component={WallpaperScreen} />
      <Tab.Screen
        name="Live"
        component={LiveWallpaperScreen}
        options={{ title: 'Live' }}
      />
      <Tab.Screen name="Icons" component={IconsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
