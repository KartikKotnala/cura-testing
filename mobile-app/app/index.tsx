import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, StyleSheet, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { getOnboardedFlag } from '../src/services/authService';
import { palette } from '../src/theme/tokens';

export default function Index() {
  const { user, isLoading: authLoading } = useAuth();

  // null = not yet read from AsyncStorage
  const [onboarded, setOnboarded] = useState<boolean | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    getOnboardedFlag().then((flag) => {
      setOnboarded(flag);
    });
  }, []);

  // Fade in the spinner so it doesn't flash harshly
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, []);

  // Wait until BOTH auth AND onboard flag are resolved
  const ready = !authLoading && onboarded !== null;

  if (!ready) {
    return (
      <Animated.View style={[styles.boot, { opacity: fadeAnim }]}>
        <ActivityIndicator size="large" color={palette.primary} />
      </Animated.View>
    );
  }

  // New user — show splash onboarding
  if (!onboarded) {
    return <Redirect href="/Splash" />;
  }

  // Returning user, not logged in
  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  // Logged-in user — go to app
  return <Redirect href="/(app)/(tabs)" />;
}

const styles = StyleSheet.create({
  boot: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});
