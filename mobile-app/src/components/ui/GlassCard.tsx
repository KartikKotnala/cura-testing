import React from 'react';
import { View, ViewProps, StyleSheet, ViewStyle } from 'react-native';
import { spacing } from '../../theme/tokens';

/**
 * @deprecated Splash authority uses flat white layout — use FormSection instead.
 */
export function GlassCard({ children, style, ...props }: ViewProps & { style?: ViewStyle; glow?: boolean }) {
  return (
    <View style={[styles.wrap, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.lg,
  },
});
