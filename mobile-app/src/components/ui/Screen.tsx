import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { palette, spacing } from '../../theme/tokens';

interface ScreenProps {
  children: React.ReactNode;
  style?: ViewStyle;
  keyboard?: boolean;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

/**
 * App shell — flat white background matching Splash (no gradients).
 */
export function Screen({
  children,
  style,
  keyboard = true,
  edges = ['top', 'bottom'],
}: ScreenProps) {
  const content = (
    <SafeAreaView style={[styles.safe, style]} edges={edges}>
      {children}
    </SafeAreaView>
  );

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={palette.white} />
      {keyboard ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: palette.white,
  },
  flex: { flex: 1 },
  safe: {
    flex: 1,
    paddingHorizontal: spacing.screen,
  },
});
