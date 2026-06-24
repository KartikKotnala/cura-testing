import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { palette, radius, spacing, layout, motion } from '../../theme/tokens';
import { Text } from './Text';
import type { UserRole } from '../../types';

const { width } = Dimensions.get('window');
const TRACK_PADDING = 3;
const TRACK_WIDTH = width - spacing.screen * 2;
const SEGMENT_WIDTH = TRACK_WIDTH / 2 - TRACK_PADDING;

const DOCTOR_TRACK = '#243547';
const DOCTOR_SLIDER = '#29C3F3';
const DOCTOR_BORDER = '#334D63';

interface RoleToggleProps {
  value: UserRole;
  onChange: (role: UserRole) => void;
  isDoctor?: boolean;
}

/**
 * Segmented control — patient: white + cyan pill; doctor: dark navy + cyan pill.
 */
export function RoleToggle({ value, onChange, isDoctor = false }: RoleToggleProps) {
  return (
    <View
      style={[
        styles.container,
        isDoctor && { backgroundColor: DOCTOR_TRACK, borderColor: DOCTOR_BORDER },
      ]}
    >
      <View
        style={[
          styles.slider,
          value === 'doctor' && { left: SEGMENT_WIDTH + TRACK_PADDING },
          { backgroundColor: isDoctor ? DOCTOR_SLIDER : palette.primary },
        ]}
      />
      <TouchableOpacity
        style={styles.btn}
        onPress={() => onChange('patient')}
        activeOpacity={motion.pressOpacity}
      >
        <Text
          variant="label"
          style={
            value === 'patient'
              ? styles.activeText
              : isDoctor
              ? styles.inactiveTextDark
              : styles.inactiveText
          }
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
          style={
            value === 'doctor'
              ? styles.activeText
              : isDoctor
              ? styles.inactiveTextDark
              : styles.inactiveText
          }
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
  inactiveTextDark: { color: '#8BAABF', fontWeight: '600' },
});
