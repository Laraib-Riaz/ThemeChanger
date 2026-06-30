/**
 * SettingsScreen — theme mode (light/dark/system) and accent color.
 * Fully functional in Phase 0 since it only touches the settings store.
 */
import React from 'react';
import { Pressable, View } from 'react-native';
import { Screen, Text, Card } from '../../components';
import { useTheme } from '../../design-system/ThemeProvider';
import { ThemeMode, useSettingsStore } from '../../state/settingsStore';
import { palette } from '../../design-system/tokens/colors';

const MODES: { key: ThemeMode; label: string }[] = [
  { key: 'system', label: 'System' },
  { key: 'light', label: 'Light' },
  { key: 'dark', label: 'Dark' },
];

const ACCENTS = [
  palette.violet600,
  '#FF4D6D',
  '#2ECC71',
  '#F59E0B',
  '#3B82F6',
  '#EC4899',
];

export function SettingsScreen() {
  const theme = useTheme();
  const themeMode = useSettingsStore(s => s.themeMode);
  const accentColor = useSettingsStore(s => s.accentColor);
  const setThemeMode = useSettingsStore(s => s.setThemeMode);
  const setAccentColor = useSettingsStore(s => s.setAccentColor);

  return (
    <Screen scroll>
      <Text variant="title">Settings</Text>

      <Text variant="heading" style={{ marginTop: theme.spacing.xl, marginBottom: theme.spacing.sm }}>
        Appearance
      </Text>
      <Card>
        <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
          {MODES.map(m => {
            const active = themeMode === m.key;
            return (
              <Pressable
                key={m.key}
                onPress={() => setThemeMode(m.key)}
                style={{
                  flex: 1,
                  paddingVertical: theme.spacing.md,
                  borderRadius: theme.radius.md,
                  alignItems: 'center',
                  backgroundColor: active ? theme.colors.accent : theme.colors.surfaceAlt,
                }}>
                <Text color={active ? theme.colors.onAccent : theme.colors.text} weight="semibold">
                  {m.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Text variant="heading" style={{ marginTop: theme.spacing.xl, marginBottom: theme.spacing.sm }}>
        Accent color
      </Text>
      <Card>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.md }}>
          {ACCENTS.map(c => {
            const active = (accentColor ?? palette.violet600) === c;
            return (
              <Pressable
                key={c}
                onPress={() => setAccentColor(c)}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: theme.radius.pill,
                  backgroundColor: c,
                  borderWidth: active ? 3 : 0,
                  borderColor: theme.colors.text,
                }}
              />
            );
          })}
        </View>
      </Card>
    </Screen>
  );
}
