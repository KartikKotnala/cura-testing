import React from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';
import { palette, typography } from '../../theme/tokens';

type Variant = 'title' | 'subtitle' | 'button' | 'label' | 'link' | 'linkAccent';

interface AppTextProps extends TextProps {
  variant?: Variant;
  muted?: boolean;
  accent?: boolean;
  error?: boolean;
}

/**
 * Typography variants map 1:1 to Splash text styles.
 */
export function Text({
  variant = 'subtitle',
  muted,
  accent,
  error,
  style,
  ...props
}: AppTextProps) {
  return (
    <RNText
      style={[
        styles.base,
        styles[variant],
        muted && styles.muted,
        accent && styles.accent,
        error && styles.error,
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: { color: palette.textDark },
  title: {
    fontSize: typography.title.fontSize,
    fontWeight: typography.title.fontWeight,
    lineHeight: typography.title.lineHeight,
    color: typography.title.color,
  },
  subtitle: {
    fontSize: typography.subtitle.fontSize,
    lineHeight: typography.subtitle.lineHeight,
    color: typography.subtitle.color,
  },
  button: {
    fontSize: typography.button.fontSize,
    fontWeight: typography.button.fontWeight,
    color: typography.button.color,
  },
  label: {
    fontSize: typography.label.fontSize,
    fontWeight: typography.label.fontWeight,
    lineHeight: typography.label.lineHeight,
    color: typography.label.color,
  },
  link: {
    fontSize: typography.link.fontSize,
    lineHeight: typography.link.lineHeight,
    color: typography.link.color,
  },
  linkAccent: {
    fontSize: typography.linkAccent.fontSize,
    fontWeight: typography.linkAccent.fontWeight,
    lineHeight: typography.linkAccent.lineHeight,
    color: typography.linkAccent.color,
  },
  muted: { color: palette.textLight },
  accent: { color: palette.primary },
  error: {
    color: palette.textDark,
    fontWeight: typography.label.fontWeight,
  },
});
