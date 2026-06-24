import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { palette, layout, radius, shadows, typography, motion } from '../../theme/tokens';
import { Text } from './Text';

type Variant = 'primary' | 'secondary';

interface ButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: Variant;
  style?: ViewStyle;
  textStyle?: TextStyle;
  isDoctor?: boolean;
}

/** Primary CTA — in doctor mode the button goes white with dark text */
export function Button({
  title,
  onPress,
  loading,
  disabled,
  variant = 'primary',
  style,
  textStyle,
  isDoctor = false,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.base,
        variant === 'primary'
          ? isDoctor
            ? styles.primaryDoctor
            : styles.primary
          : styles.secondary,
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={motion.pressOpacity}
    >
      {loading ? (
        <ActivityIndicator color={isDoctor ? palette.textDark : palette.white} />
      ) : (
        <Text
          variant="button"
          style={[
            isDoctor && styles.doctorBtnText,
            variant === 'secondary' && styles.secondaryText,
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: layout.button.height,
    borderRadius: radius.button,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  primary: {
    backgroundColor: palette.primary,
    ...shadows.primaryButton,
  },
  primaryDoctor: {
    backgroundColor: palette.white,
    ...shadows.primaryButton,
  },
  secondary: {
    backgroundColor: palette.white,
    borderWidth: 1,
    borderColor: palette.grey,
  },
  disabled: { opacity: 0.5 },
  secondaryText: {
    color: palette.primary,
    fontWeight: typography.linkAccent.fontWeight,
  },
  doctorBtnText: {
    color: palette.textDark,
  },
});
