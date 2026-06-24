import React, { useState } from 'react';
import {
  View,
  TextInput,
  TextInputProps,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { palette, radius, spacing, typography } from '../../theme/tokens';
import { Text } from './Text';

const DOCTOR_BG = '#243547';
const DOCTOR_BORDER = '#334D63';
const DOCTOR_TEXT = '#FFFFFF';
const DOCTOR_PLACEHOLDER = '#8BAABF';
const DOCTOR_BORDER_FOCUSED = '#29C3F3';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  isDoctor?: boolean;
}

export function Input({
  label,
  error,
  containerStyle,
  style,
  onFocus,
  onBlur,
  isDoctor = false,
  ...props
}: InputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.group, containerStyle]}>
      {label ? (
        <Text
          variant="label"
          style={isDoctor ? { color: '#8BAABF' } : undefined}
        >
          {label}
        </Text>
      ) : null}
      <TextInput
        style={[
          styles.input,
          focused && styles.inputFocused,
          error ? styles.inputError : null,
          isDoctor && styles.inputDoctor,
          isDoctor && focused && styles.inputDoctorFocused,
          style,
        ]}
        placeholderTextColor={isDoctor ? DOCTOR_PLACEHOLDER : palette.textLight}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        {...props}
      />
      {error ? (
        <Text variant="subtitle" error style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { marginBottom: spacing.lg },
  input: {
    height: 50,
    marginTop: spacing.sm,
    backgroundColor: palette.white,
    borderRadius: radius.dotActive,
    paddingHorizontal: spacing.screen,
    color: palette.textDark,
    borderWidth: 1,
    borderColor: palette.grey,
    fontSize: typography.subtitle.fontSize,
  },
  inputFocused: {
    borderColor: palette.primary,
  },
  inputError: {
    borderColor: palette.textDark,
  },
  inputDoctor: {
    backgroundColor: DOCTOR_BG,
    borderColor: DOCTOR_BORDER,
    color: DOCTOR_TEXT,
  },
  inputDoctorFocused: {
    borderColor: DOCTOR_BORDER_FOCUSED,
  },
  error: { marginTop: spacing.xs, textAlign: 'left' },
});
