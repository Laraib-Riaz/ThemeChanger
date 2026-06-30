/**
 * HomeScreen — the dashboard. Shows quick actions and the current theme state.
 * Layout adapts to device width (single column on phones, two on tablets).
 */
import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Text, Card, Button } from '../../components';
import { useTheme } from '../../design-system/ThemeProvider';
import { useResponsive } from '../../design-system/responsive';

const ACTIONS = [
  { key: 'Wallpaper', emoji: '🖼️', title: 'Wallpaper', desc: 'Set a photo as your home or lock screen' },
  { key: 'Live', emoji: '🎞️', title: 'Live Wallpaper', desc: 'Use a video or GIF as a moving wallpaper' },
  { key: 'Icons', emoji: '✨', title: 'Icon Theme', desc: 'Apply icon packs and custom app icons' },
  { key: 'Settings', emoji: '⚙️', title: 'Settings', desc: 'Theme mode, accent color and more' },
] as const;

export function HomeScreen() {
  const theme = useTheme();
  const { isTablet } = useResponsive();
  const navigation = useNavigation<any>();

  return (
    <Screen scroll>
      <Text variant="caption" muted>
        Welcome back
      </Text>
      <Text variant="title" style={{ marginBottom: theme.spacing.xs }}>
        Theme Studio
      </Text>
      <Text variant="body" muted style={{ marginBottom: theme.spacing.xl }}>
        Customize your phone — wallpaper, lock screen, live wallpapers and icons.
      </Text>

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: theme.spacing.lg,
        }}>
        {ACTIONS.map(action => (
          <Card
            key={action.key}
            onPress={() => navigation.navigate(action.key)}
            style={{
              // 2 columns on tablets, 1 column on phones
              width: isTablet ? '48%' : '100%',
            }}>
            <Text style={{ fontSize: 28, marginBottom: theme.spacing.sm }}>
              {action.emoji}
            </Text>
            <Text variant="heading">{action.title}</Text>
            <Text variant="caption" muted style={{ marginTop: 4 }}>
              {action.desc}
            </Text>
          </Card>
        ))}
      </View>

      <View style={{ height: theme.spacing.xl }} />
      <Button
        label="Apply a wallpaper"
        onPress={() => navigation.navigate('Wallpaper')}
      />
    </Screen>
  );
}
