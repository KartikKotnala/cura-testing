import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { palette, radius, spacing, layout, motion } from '../../theme/tokens';
import { Text } from './Text';
import type { UserRole } from '../../types';

const { width } = Dimensions.get('window');
const TRACK_PADDING = 3;
const TRACK_WIDTH = width - spacing.screen * 2;
const SEGMENT_WIDTH = TRACK_WIDTH / 2 - TRACK_PADDING;

interface RoleToggleProps {
  value: UserRole;
  onChange: (role: UserRole) => void;
}

/**
 * Segmented control — visual language from Splash pagination (grey + primary pill).
 */
export function RoleToggle({ value, onChange }: RoleToggleProps) {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.slider,
          value === 'doctor' && { left: SEGMENT_WIDTH + TRACK_PADDING },
        ]}
      />
      <TouchableOpacity
        style={styles.btn}
        onPress={() => onChange('patient')}
        activeOpacity={motion.pressOpacity}
      >
        <Text
          variant="label"
          style={value === 'patient' ? styles.activeText : styles.inactiveText}
        >
          Patient
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => onChange('doctor')}
        activeOpacity={motion.pressOpacity}
      >
        <Text
          variant="label"
          style={value === 'doctor' ? styles.activeText : styles.inactiveText}
        >
          Doctor
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: layout.button.height,
    backgroundColor: palette.white,
    borderRadius: radius.button,
    position: 'relative',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: palette.grey,
    padding: TRACK_PADDING,
  },
  slider: {
    position: 'absolute',
    left: TRACK_PADDING,
    top: TRACK_PADDING,
    bottom: TRACK_PADDING,
    width: SEGMENT_WIDTH,
    backgroundColor: palette.primary,
    borderRadius: radius.button - TRACK_PADDING,
  },
  btn: { flex: 1, alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  activeText: { color: palette.white },
  inactiveText: { color: palette.textLight, fontWeight: '600' },
});
