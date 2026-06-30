# Responsive Design

The UI is built to look right on **every device** — small phones, large phones,
foldables, and tablets — in both orientations.

## How it works (`src/design-system/responsive.ts`)

Designs are authored against a **390 × 844** baseline. Helpers scale from there:

| Helper | Scales by | Use for |
|--------|-----------|---------|
| `scale(n)` | screen width | horizontal sizes, widths |
| `verticalScale(n)` | screen height | vertical sizes |
| `moderateScale(n, f=0.5)` | dampened width | **font sizes, padding** (default) |
| `useResponsive()` | live | anything that must update on rotation/split-screen |

`moderateScale` is the default for type and spacing because it grows gently —
text gets a bit bigger on a tablet, not cartoonishly large.

## Breakpoints & device classes

```ts
breakpoints = { phone: 0, largePhone: 430, tablet: 600, largeTablet: 900 }
```

`useResponsive()` returns: `width`, `height`, `isLandscape`, `deviceClass`,
`isTablet`, and the three scaling functions — all recomputed on dimension
changes.

## Adapting layout (example)

The Home dashboard switches from a single column on phones to a two-column grid
on tablets:

```tsx
const { isTablet } = useResponsive();
<Card style={{ width: isTablet ? '48%' : '100%' }} />
```

## Rules of thumb

- **Never use raw pixel constants** for type/padding — wrap them in
  `moderateScale`.
- **Use `useResponsive()` (not the static helpers)** when a value must change on
  rotation or split-screen.
- **Use `flexWrap` + percentage widths** for grids so they reflow on any width.
- **Test on:** a small phone (~360dp), a large phone (~430dp), and a tablet
  (~800dp), in portrait and landscape.
- Safe-area insets are handled by the `Screen` component on every screen.
