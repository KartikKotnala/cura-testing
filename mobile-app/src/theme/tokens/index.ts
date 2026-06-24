/**
 * Design tokens — single source of truth derived from Splash screens.
 * @see docs/design-system.md
 */

export { palette, colors, splash } from './colors';
export { typography, fontWeight } from './typography';
export { spacing } from './spacing';
export { radius } from './radius';
export { shadows } from './shadows';
export { motion } from './motion';
export { layout } from './layout';

import { palette, colors } from './colors';
import { typography, fontWeight } from './typography';
import { spacing } from './spacing';
import { radius } from './radius';
import { shadows } from './shadows';
import { layout } from './layout';
import { motion } from './motion';

/** Gradients: not used on Splash — app background is flat white */
export const gradients = {
  none: [palette.white, palette.white] as [string, string],
};

/**
 * Legacy exports — map to splash-derived tokens only.
 */
export const COLORS = {
  primary: palette.primary,
  white: palette.white,
  background: palette.white,
  textPrimary: palette.textDark,
  textSecondary: palette.textLight,
  textMuted: palette.textLight,
  textInverse: palette.white,
  border: palette.grey,
  borderFocused: palette.primary,
  surface: palette.white,
  surfaceHover: palette.white,
  error: palette.textDark,
};

export const TYPOGRAPHY = {
  title: typography.title.fontSize,
  subtitle: typography.subtitle.fontSize,
  button: typography.button.fontSize,
  sm: 16,
  base: 16,
  md: 16,
  lg: 18,
  regular: fontWeight.regular,
  medium: '500' as const,
  semibold: fontWeight.semibold,
  bold: fontWeight.bold,
  extrabold: fontWeight.extrabold,
};

export const SPACING = spacing;
export const RADIUS = radius;
export const SHADOWS = shadows;
export const LAYOUT = layout;
export const MOTION = motion;

/** @deprecated Splash uses flat sections, not glass cards */
export const GLASS_CARD = {
  backgroundColor: palette.white,
  borderRadius: radius.button,
  borderWidth: 0,
};
