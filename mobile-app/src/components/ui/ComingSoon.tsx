import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { palette, spacing, radius } from '../../theme/tokens';
import { Text } from './Text';

interface ComingSoonProps {
  title?: string;
  description?: string;
}

export function ComingSoon({ title = 'Coming Soon', description = 'This feature is under development.' }: ComingSoonProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="construct-outline" size={32} color={palette.primary} />
      </View>
      <Text variant="title" style={styles.title}>{title}</Text>
      <Text variant="subtitle" style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.surfaceMuted,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: palette.grey,
    borderStyle: 'dashed',
    marginVertical: spacing.base,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: palette.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.base,
  },
  title: {
    color: palette.textDark,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  description: {
    color: palette.textLight,
    textAlign: 'center',
  },
});
