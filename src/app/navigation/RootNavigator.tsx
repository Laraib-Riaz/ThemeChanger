/**
 * Root navigator — wraps the tab navigator in a native stack so detail routes
 * (like the launcher app drawer) can be pushed on top.
 */
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { TabNavigator } from './TabNavigator';
import { LauncherScreen } from '../../screens/launcher/LauncherScreen';
import { useTheme } from '../../design-system/ThemeProvider';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const theme = useTheme();
  return (
    <Stack.Navigator>
      <Stack.Screen name="Tabs" component={TabNavigator} options={{ headerShown: false }} />
      <Stack.Screen
        name="Launcher"
        component={LauncherScreen}
        options={{
          title: 'App Drawer',
          headerStyle: { backgroundColor: theme.colors.surface },
          headerTintColor: theme.colors.text,
        }}
      />
    </Stack.Navigator>
  );
}
