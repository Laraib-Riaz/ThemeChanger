/**
 * LiveWallpaperScreen — pick a video, preview it (muted, looping), and apply it
 * as a live wallpaper. The actual wallpaper engine is battery-friendly by
 * design (see docs/PERFORMANCE.md): pauses when hidden, hardware decode, silent.
 */
import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import Video from 'react-native-video';
import { Screen, Text, Card, Button } from '../../components';
import { useTheme } from '../../design-system/ThemeProvider';
import { useResponsive } from '../../design-system/responsive';
import { LiveWallpaperService, FileService } from '../../services';
import { MediaAsset } from '../../types';

export function LiveWallpaperScreen() {
  const theme = useTheme();
  const { height } = useResponsive();
  const [selected, setSelected] = useState<MediaAsset | null>(null);
  const [busy, setBusy] = useState(false);

  async function pick() {
    try {
      setBusy(true);
      const asset = await FileService.pickMedia('video');
      if (asset) setSelected(asset);
    } catch (e) {
      Alert.alert('Could not pick video', String((e as Error).message));
    } finally {
      setBusy(false);
    }
  }

  async function apply() {
    if (!selected) {
      Alert.alert('Pick a video first');
      return;
    }
    try {
      setBusy(true);
      await LiveWallpaperService.apply(selected);
    } catch (e) {
      Alert.alert('Could not apply', String((e as Error).message));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen scroll>
      <Text variant="title">Live Wallpaper</Text>
      <Text variant="body" muted style={{ marginVertical: theme.spacing.md }}>
        Use a video as a moving wallpaper.
      </Text>

      <Card padded={false} style={{ overflow: 'hidden', marginBottom: theme.spacing.lg }}>
        {selected ? (
          <Video
            source={{ uri: selected.uri }}
            style={{ width: '100%', height: height * 0.4 }}
            repeat
            muted
            resizeMode="cover"
            paused={false}
          />
        ) : (
          <View
            style={{
              height: height * 0.4,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: theme.colors.surfaceAlt,
            }}>
            <Text muted>No video selected</Text>
          </View>
        )}
      </Card>

      <Card style={{ marginBottom: theme.spacing.lg }}>
        <Text variant="heading">Battery-friendly by design 🔋</Text>
        <Text variant="caption" muted style={{ marginTop: 6 }}>
          The live wallpaper pauses when your screen is off, uses hardware video
          decoding, and plays silently to keep your phone cool and smooth.
        </Text>
      </Card>

      <Button label="Pick a video" loading={busy} onPress={pick} />
      <View style={{ height: theme.spacing.md }} />
      <Button label="Set as live wallpaper" variant="secondary" loading={busy} onPress={apply} />
    </Screen>
  );
}
