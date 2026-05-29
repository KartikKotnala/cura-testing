import { useEffect, useState } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { getOnboardedFlag } from '../src/services/authService';
import { palette } from '../src/theme/tokens';

export default function Index() {
  const { user, isLoading: authLoading } = useAuth();
  const [onboarded, setOnboarded] = useState<boolean | null>(null);

  useEffect(() => {
    getOnboardedFlag().then(setOnboarded);
  }, []);

  if (authLoading || onboarded === null) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator size="large" color={palette.primary} />
      </View>
    );
  }

  if (!onboarded) {
    return <Redirect href="/Splash" />;
  }

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/(app)" />;
}

const styles = StyleSheet.create({
  boot: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: palette.white,
  },
});
