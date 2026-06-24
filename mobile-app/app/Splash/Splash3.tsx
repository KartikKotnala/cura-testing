import React from 'react';
import { Text, View, Image, TouchableOpacity, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';
import {
  SPLASH_COLORS,
  ILLUSTRATION_ASPECT,
  splashStyles,
  illustrationStyle,
} from '../../src/theme/splashLayout';
import { setOnboarded } from '../../src/redux/slices/appSlice';
import { setOnboardedFlag } from '../../src/services/authService';

const DOT_SIZE = 5;
const DOT_ACTIVE_W = 16;

function CuraWordmark() {
  return (
    <View style={styles.wordmarkWrap}>
      <View style={styles.wordmarkRow}>
        <View style={styles.wordmarkDot} />
        <Text style={styles.wordmark}>CURA</Text>
      </View>
      <View style={styles.wordmarkLine} />
    </View>
  );
}

export default function Splash3() {
  const router = useRouter();
  const dispatch = useDispatch();

  const finish = async () => {
    dispatch(setOnboarded(true));
    await setOnboardedFlag(true);
    router.replace('/(auth)/login');
  };

  return (
    <SafeAreaView style={splashStyles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={SPLASH_COLORS.white} />
      <CuraWordmark />
      <View style={splashStyles.illustrationArea}>
        <Image
          source={require('../../assets/splash/Group 3.png')}
          style={illustrationStyle(ILLUSTRATION_ASPECT.group3)}
          resizeMode="contain"
        />
      </View>
      <View style={styles.bottomSection}>
        <View style={styles.textBlock}>
          <Text style={splashStyles.title}>Get Started Today</Text>
          <Text style={splashStyles.subtitle}>
            Your health journey begins now. Let&apos;s get you signed up!
          </Text>
        </View>
        <View style={styles.dotsRow}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dotActive} />
        </View>
        <TouchableOpacity
          style={splashStyles.button}
          activeOpacity={0.8}
          onPress={finish}
        >
          <Text style={splashStyles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wordmarkWrap: { alignItems: 'center', paddingTop: 14, paddingBottom: 8, gap: 3 },
  wordmarkRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  wordmarkDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: SPLASH_COLORS.primary },
  wordmark: { fontSize: 22, fontWeight: '800', letterSpacing: 6, color: SPLASH_COLORS.primary },
  wordmarkLine: { width: 32, height: 2, borderRadius: 1, backgroundColor: SPLASH_COLORS.primary, opacity: 0.5 },
  bottomSection: { paddingHorizontal: 24, paddingBottom: 36, paddingTop: 16, gap: 20 },
  textBlock: { alignItems: 'center', gap: 10 },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6 },
  dot: { width: DOT_SIZE, height: DOT_SIZE, borderRadius: DOT_SIZE / 2, backgroundColor: SPLASH_COLORS.grey },
  dotActive: { width: DOT_ACTIVE_W, height: DOT_SIZE, borderRadius: DOT_SIZE / 2, backgroundColor: SPLASH_COLORS.primary },
});
