/**
 * LauncherScreen — the app drawer. Lists installed apps (from the native
 * LauncherModule), lets the user launch them, and guides setting this app as
 * the default home launcher (required to theme icons system-wide).
 *
 * The list is virtualized (FlatList) and icons are fixed-size for smooth
 * scrolling — see docs/PERFORMANCE.md.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, FlatList, Image, Pressable, View } from 'react-native';
import { Screen, Text, Button, Card } from '../../components';
import { useTheme } from '../../design-system/ThemeProvider';
import { useResponsive } from '../../design-system/responsive';
import { LauncherService } from '../../services';
import { useIconStore } from '../../state/iconStore';
import { InstalledApp } from '../../types';

export function LauncherScreen() {
  const theme = useTheme();
  const { isTablet } = useResponsive();
  const apps = useIconStore(s => s.apps);
  const [loading, setLoading] = useState(false);
  const [isDefault, setIsDefault] = useState<boolean | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      await LauncherService.refreshApps(false);
      setIsDefault(await LauncherService.isDefaultLauncher());
    } catch (e) {
      Alert.alert('Not available', String((e as Error).message));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onLaunch = async (app: InstalledApp) => {
    try {
      await LauncherService.launch(app.packageName);
    } catch (e) {
      Alert.alert('Could not open', String((e as Error).message));
    }
  };

  const numColumns = isTablet ? 6 : 4;

  return (
    <Screen padded={false}>
      <View style={{ padding: theme.spacing.lg, paddingBottom: theme.spacing.sm }}>
        <Text variant="title">App Drawer</Text>
        {isDefault === false && (
          <Card style={{ marginTop: theme.spacing.md }}>
            <Text variant="heading">Make this your home app</Text>
            <Text variant="caption" muted style={{ marginVertical: 6 }}>
              To apply your icon theme everywhere, set Theme Studio as the default
              launcher.
            </Text>
            <Button
              label="Set as default launcher"
              onPress={() => LauncherService.openSetDefaultLauncher()}
            />
          </Card>
        )}
      </View>

      <FlatList
        key={numColumns}
        data={apps}
        keyExtractor={item => item.packageName}
        numColumns={numColumns}
        refreshing={loading}
        onRefresh={load}
        contentContainerStyle={{ padding: theme.spacing.md }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => onLaunch(item)}
            style={{
              flex: 1 / numColumns,
              alignItems: 'center',
              paddingVertical: theme.spacing.md,
            }}>
            {item.icon ? (
              <Image
                source={{ uri: item.icon }}
                style={{ width: 48, height: 48, borderRadius: theme.radius.md }}
              />
            ) : (
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: theme.radius.md,
                  backgroundColor: theme.colors.surfaceAlt,
                }}
              />
            )}
            <Text
              variant="caption"
              numberOfLines={1}
              style={{ marginTop: 6, maxWidth: 72, textAlign: 'center' }}>
              {item.label}
            </Text>
          </Pressable>
        )}
        ListEmptyComponent={
          loading ? null : (
            <Text muted align="center" style={{ marginTop: theme.spacing.xxl }}>
              No apps loaded yet. Pull to refresh.
            </Text>
          )
        }
      />
    </Screen>
  );
}
