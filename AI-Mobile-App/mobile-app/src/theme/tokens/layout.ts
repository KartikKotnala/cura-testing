import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

/**
 * Layout constants — extracted from Splash screens.
 */
export const layout = {
  screenWidth: width,
  screenHeight: height,
  logo: {
    width: 130,
    height: 58,
  },
  button: {
    height: 56,
  },
  dot: {
    size: 8,
    activeSize: 10,
    activeHeight: 10,
  },
  illustration: {
    widthRatio: 0.82,
    maxHeightRatio: 0.36,
  },
  bottomPadding: Platform.OS === 'ios' ? 16 : 24,
} as const;
