import React from 'react';
import { View, StyleSheet, ViewProps, TouchableOpacity } from 'react-native';
import { palette, radius, shadows, spacing } from '../../theme/tokens';
import { Text } from './Text';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'elevated' | 'flat' | 'outline';
}

export function Card({ children, onPress, variant = 'flat', style, ...rest }: CardProps) {
  const Component = onPress ? TouchableOpacity : View;
  
  return (
    <Component
      style={[
        styles.card,
        variant === 'elevated' && styles.elevated,
        variant === 'outline' && styles.outline,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
      {...rest}
    >
      {children}
    </Component>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.white,
    borderRadius: radius.md,
    padding: spacing.base,
    marginBottom: spacing.base,
  },
  elevated: {
    ...shadows.primaryButton,
    shadowColor: palette.textDark, // subtle shadow
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  outline: {
    borderWidth: 1,
    borderColor: palette.grey,
  },
});
