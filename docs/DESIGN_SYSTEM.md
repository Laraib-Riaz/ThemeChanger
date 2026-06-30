# Design System

A small, token-driven design system. **Components never hard-code colors or
sizes** — they read from the theme and the responsive helpers. This is what
keeps the UI consistent and makes light/dark + accent theming trivial.

## Tokens (`src/design-system/tokens`)

| File | Provides |
|------|----------|
| `colors.ts` | `palette` (raw) + `lightColors` / `darkColors` (semantic) |
| `spacing.ts` | `spacing.xs … xxxl` (4 → 48 dp) |
| `typography.ts` | font sizes, weights, line heights |
| `radius.ts` | corner radius + elevation presets |

### Semantic colors

Components use **semantic** names, not raw hex, so both themes "just work":

`background`, `surface`, `surfaceAlt`, `border`, `text`, `textMuted`,
`accent`, `onAccent`, `success`, `warning`, `danger`.

## Theme (`theme.ts`)

`lightTheme` and `darkTheme` bundle all tokens. `withAccent(theme, color)`
returns a copy with the user's accent applied.

## ThemeProvider & useTheme

```tsx
import { useTheme } from '../design-system';

function MyView() {
  const t = useTheme();
  return <View style={{ backgroundColor: t.colors.surface, padding: t.spacing.lg }} />;
}
```

The provider resolves `light` / `dark` / `system` from `settingsStore` and
applies the accent. It also bridges into React Navigation's theme (see
`AppProviders`).

### Light / dark / system

Set via Settings → Appearance. `system` follows the OS using
`useColorScheme()`. Changing it re-themes the whole app instantly because every
component reads from `useTheme()`.

## Components (`src/components`)

| Component | Purpose |
|-----------|---------|
| `Screen` | Safe-area page container, themed background, themed status bar, optional scroll |
| `Text` | Themed text with `variant` (display/title/heading/body/caption) + responsive sizing |
| `Button` | Primary/secondary/ghost, native-driver press animation, loading state |
| `Card` | Elevated themed surface, optional press ripple |

### Usage example

```tsx
import { Screen, Text, Button, Card } from '../../components';

<Screen scroll>
  <Text variant="title">Hello</Text>
  <Card><Text muted>Grouped content</Text></Card>
  <Button label="Continue" onPress={...} />
</Screen>
```

## Adding a component

1. Read tokens via `useTheme()`; size with `moderateScale` (see
   [RESPONSIVE.md](./RESPONSIVE.md)).
2. Keep it presentational — no business logic.
3. Export it from `src/components/index.ts`.
