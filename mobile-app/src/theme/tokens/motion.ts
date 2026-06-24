/**
 * Motion — extracted from Splash navigation and interactions.
 */
export const motion = {
  /** Splash Stack screenOptions.animationDuration */
  screenTransitionMs: 300,
  screenAnimation: 'slide_from_right' as const,
  /** Splash CTA activeOpacity */
  pressOpacity: 0.8,
  /** Splash FlatList scrollEventThrottle */
  scrollThrottle: 16,
  /** Splash horizontal paging */
  pagingEnabled: true,
} as const;
