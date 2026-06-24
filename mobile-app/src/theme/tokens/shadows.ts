import { palette } from './colors';

/**
 * Shadows / glow — extracted from Splash primary CTA only.
 * Splash does not use card elevation elsewhere.
 */
export const shadows = {
  primaryButton: {
    shadowColor: palette.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
} as const;
