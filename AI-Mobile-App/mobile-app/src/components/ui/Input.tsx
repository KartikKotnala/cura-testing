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

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
}

export function Input({
  label,
  error,
  containerStyle,
  style,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.group, containerStyle]}>
      {label ? <Text variant="label">{label}</Text> : null}
      <TextInput
        style={[
          styles.input,
          focused && styles.inputFocused,
          error ? styles.inputError : null,
          style,
        ]}
        placeholderTextColor={palette.textLight}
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
  error: { marginTop: spacing.xs, textAlign: 'left' },
});
