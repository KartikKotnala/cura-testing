import { palette } from './colors';

/**
 * Typography — extracted from Splash title, subtitle, and buttonText styles.
 */
export const typography = {
  title: {
    fontSize: 22,
    fontWeight: '800' as const,
    lineHeight: 28,
    color: palette.textDark,
    textAlign: 'center' as const,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    color: palette.textLight,
    textAlign: 'center' as const,
  },
  button: {
    fontSize: 18,
    fontWeight: 'bold' as const,
    color: palette.white,
  },
  /** Form labels — same scale as subtitle, primary text color for hierarchy */
  label: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
    color: palette.textDark,
  },
  link: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    color: palette.textLight,
  },
  linkAccent: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
    color: palette.primary,
  },
} as const;

/** Legacy weight tokens */
export const fontWeight = {
  regular: '400' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
} as const;
