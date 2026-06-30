/**
 * WallpaperScreen — pick an image, preview it, and set it as home / lock / both.
 */
import React, { useState } from 'react';
import { Alert, Image, View } from 'react-native';
import { Screen, Text, Card, Button } from '../../components';
import { useTheme } from '../../design-system/ThemeProvider';
import { useResponsive } from '../../design-system/responsive';
import { WallpaperService, FileService } from '../../services';
import { useWallpaperStore } from '../../state/wallpaperStore';
import { MediaAsset, WallpaperTarget } from '../../types';

export function WallpaperScreen() {
  const theme = useTheme();
  const { height } = useResponsive();
  const addToLibrary = useWallpaperStore(s => s.addToLibrary);
  const [selected, setSelected] = useState<MediaAsset | null>(null);
  const [busy, setBusy] = useState(false);

  async function pick() {
    try {
      setBusy(true);
      const asset = await FileService.pickMedia('image');
      if (asset) {
        setSelected(asset);
        addToLibrary(asset);
      }
    } catch (e) {
      Alert.alert('Could not pick image', String((e as Error).message));
    } finally {
      setBusy(false);
    }
  }

  async function apply(target: WallpaperTarget) {
    if (!selected) {
      Alert.alert('Pick an image first');
      return;
    }
    try {
      setBusy(true);
      await WallpaperService.apply(selected, target);
      Alert.alert('Done', `Wallpaper applied to ${target}.`);
    } catch (e) {
      Alert.alert('Could not set wallpaper', String((e as Error).message));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen scroll>
      <Text variant="title">Wallpaper</Text>
      <Text variant="body" muted style={{ marginVertical: theme.spacing.md }}>
        Choose a photo and apply it to your home screen, lock screen, or both.
      </Text>

      <Card padded={false} style={{ overflow: 'hidden', marginBottom: theme.spacing.lg }}>
        {selected ? (
          <Image
            source={{ uri: selected.uri }}
            style={{ width: '100%', height: height * 0.4 }}
            resizeMode="cover"
          />
        ) : (
          <View
            style={{
              height: height * 0.4,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: theme.colors.surfaceAlt,
            }}>
            <Text muted>No image selected</Text>
          </View>
        )}
      </Card>

      <Button label="Pick a photo" loading={busy} onPress={pick} />

      <View style={{ height: theme.spacing.lg }} />
      <View style={{ gap: theme.spacing.md }}>
        <Button label="Set Home screen" variant="secondary" loading={busy} onPress={() => apply('home')} />
        <Button label="Set Lock screen" variant="secondary" loading={busy} onPress={() => apply('lock')} />
        <Button label="Set Both" variant="ghost" loading={busy} onPress={() => apply('both')} />
      </View>
    </Screen>
  );
}
