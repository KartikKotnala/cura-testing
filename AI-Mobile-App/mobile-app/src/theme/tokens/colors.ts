/**
 * Color palette — extracted from Splash screens (splashLayout.ts).
 * Do not add hex values outside this object.
 */
export const palette = {
  primary: '#29C3F3',
  textDark: '#2C3E50',
  textLight: '#95A5A6',
  white: '#FFFFFF',
  grey: '#E0E0E0',
} as const;

/** Semantic aliases — same hex values, app-wide naming */
export const colors = {
  background: palette.white,
  primary: palette.primary,
  text: {
    primary: palette.textDark,
    secondary: palette.textLight,
    onPrimary: palette.white,
  },
  border: {
    default: palette.grey,
    focus: palette.primary,
  },
  dot: {
    inactive: palette.grey,
    active: palette.primary,
  },
} as const;

/**
 * @deprecated Prefer `palette` or `colors`. Kept for gradual migration.
 */
export const splash = palette;
