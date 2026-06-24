import React from 'react';
import { Image, ImageStyle, StyleSheet } from 'react-native';
import { splashStyles } from '../../theme/splashLayout';

interface LogoProps {
  style?: ImageStyle;
}

/** Splash header logo — same asset and dimensions as onboarding */
export function Logo({ style }: LogoProps) {
  return (
    <Image
      source={require('../../../assets/images/Component 1.png')}
      style={[splashStyles.logoImage, style]}
      resizeMode="contain"
    />
  );
}
