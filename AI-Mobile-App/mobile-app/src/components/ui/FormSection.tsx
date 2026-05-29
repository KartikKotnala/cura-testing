import React from 'react';
import { View, ViewProps, StyleSheet, ViewStyle } from 'react-native';
import { spacing } from '../../theme/tokens';

/**
 * Content block spacing — matches Splash `textSection` rhythm (no extra chrome).
 */
export function FormSection({
  children,
  style,
  ...props
}: ViewProps & { style?: ViewStyle }) {
  return (
    <View style={[styles.section, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    alignItems: 'stretch',
    marginBottom: spacing.lg,
  },
});
