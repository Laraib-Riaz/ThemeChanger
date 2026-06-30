/**
 * IconsScreen — discover icon packs, apply one, and open the app drawer where
 * themed icons are rendered. System-wide theming requires the app to be the
 * default launcher (handled in the App Drawer screen).
 */
import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen, Text, Card, Button } from '../../components';
import { useTheme } from '../../design-system/ThemeProvider';
import { IconService } from '../../services';
import { useIconStore } from '../../state/iconStore';

export function IconsScreen() {
  const theme = useTheme();
  const navigation = useNavigation<any>();
  const packs = useIconStore(s => s.packs);
  const activePack = useIconStore(s => s.activePack);
  const [busy, setBusy] = useState(false);

  async function loadPacks() {
    try {
      setBusy(true);
      await IconService.refreshIconPacks();
    } catch (e) {
      Alert.alert('Not available', String((e as Error).message));
    } finally {
      setBusy(false);
    }
  }

  async function applyPack(packageName: string) {
    try {
      await IconService.applyPack(packageName);
      Alert.alert('Applied', 'Open the App Drawer to see your themed icons.');
    } catch (e) {
      Alert.alert('Could not apply', String((e as Error).message));
    }
  }

  return (
    <Screen scroll>
      <Text variant="title">Icon Theme</Text>
      <Text variant="body" muted style={{ marginVertical: theme.spacing.md }}>
        Apply an icon pack across your apps, or set custom icons per app.
      </Text>

      <Card style={{ marginBottom: theme.spacing.lg }}>
        <Text variant="heading">System-wide icons use the launcher</Text>
        <Text variant="caption" muted style={{ marginTop: 6 }}>
          Android only lets a home-screen launcher repaint every app's icon. This
          app includes its own — open the App Drawer and set it as your default
          home app to apply your theme everywhere.
        </Text>
        <Button
          label="Open App Drawer"
          variant="secondary"
          style={{ marginTop: theme.spacing.md }}
          onPress={() => navigation.navigate('Launcher')}
        />
      </Card>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text variant="heading">Installed icon packs</Text>
        <Button label="Scan" fullWidth={false} variant="ghost" loading={busy} onPress={loadPacks} />
      </View>

      <View style={{ gap: theme.spacing.md, marginTop: theme.spacing.md }}>
        {packs.length === 0 ? (
          <Text muted>No packs found yet. Tap “Scan” to search your device.</Text>
        ) : (
          packs.map(pack => {
            const active = activePack === pack.packageName;
            return (
              <Card key={pack.packageName} onPress={() => applyPack(pack.packageName)}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text weight="semibold">{pack.label}</Text>
                  {active && <Text color={theme.colors.accent}>● Active</Text>}
                </View>
                <Text variant="caption" muted>
                  {pack.packageName}
                </Text>
              </Card>
            );
          })
        )}
      </View>
    </Screen>
  );
}
