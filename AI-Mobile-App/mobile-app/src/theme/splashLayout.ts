import { Dimensions, Platform, StyleSheet } from 'react-native';
import { palette, spacing, radius, shadows, layout, typography } from './tokens';

const { width, height } = Dimensions.get('window');

export const SPLASH_COLORS = palette;

export const ILLUSTRATION_ASPECT = {
  group1: 744 / 706,
  group2: 308 / 240,
  group3: 342 / 325,
} as const;

const ILLUSTRATION_MAX_HEIGHT = height * layout.illustration.maxHeightRatio;

/** Canonical Splash styles — design authority for the product */
export const splashStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.white,
  },
  header: {
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.headerTop,
    alignItems: 'flex-start',
  },
  logoImage: {
    width: layout.logo.width,
    height: layout.logo.height,
  },
  illustrationArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.illustration,
  },
  illustration: {
    width: width * layout.illustration.widthRatio,
    maxHeight: ILLUSTRATION_MAX_HEIGHT,
  },
  bottomSection: {
    paddingHorizontal: spacing.screen,
    paddingBottom: layout.bottomPadding,
  },
  textSection: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: typography.title.fontSize,
    fontWeight: typography.title.fontWeight,
    color: typography.title.color,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: typography.subtitle.fontSize,
    color: typography.subtitle.color,
    textAlign: 'center',
    lineHeight: typography.subtitle.lineHeight,
    paddingHorizontal: spacing.sm,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  dot: {
    width: layout.dot.size,
    height: layout.dot.size,
    borderRadius: radius.dot,
    backgroundColor: palette.grey,
    marginHorizontal: spacing.xs,
  },
  dotActive: {
    backgroundColor: palette.primary,
    width: layout.dot.activeSize,
    height: layout.dot.activeSize,
    borderRadius: radius.dotActive,
  },
  button: {
    backgroundColor: palette.primary,
    height: layout.button.height,
    borderRadius: radius.button,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.primaryButton,
  },
  buttonText: {
    color: typography.button.color,
    fontSize: typography.button.fontSize,
    fontWeight: typography.button.fontWeight,
  },
});

export function illustrationStyle(aspectRatio: number) {
  return [splashStyles.illustration, { aspectRatio }];
}
