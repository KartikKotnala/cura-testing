/**
 * CURA palette — Splash screens + dashboard design pack (cura-mobile-app-design).
 */
export const palette = {
  primary: '#29C3F3',
  primaryDark: '#1BAAD6',
  textDark: '#2C3E50',
  textLight: '#95A5A6',
  white: '#FFFFFF',
  grey: '#E0E0E0',
  surfaceMuted: '#F5F8FA',
  accentLight: '#E8F9FE',
  success: '#27AE60',
  successBg: '#EAFAF1',
  successBorder: '#A9DFBF',
  warning: '#E67E22',
  warningBg: '#FEF9E7',
  danger: '#E74C3C',
  dangerBg: '#FDEDEC',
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
