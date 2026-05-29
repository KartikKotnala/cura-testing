import React from 'react';
import { Text, View, Image, TouchableOpacity, StatusBar } from 'react-native';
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

      <View style={splashStyles.header}>
        <Image
          source={require('../../assets/images/Component 1.png')}
          style={splashStyles.logoImage}
          resizeMode="contain"
        />
      </View>

      <View style={splashStyles.illustrationArea}>
        <Image
          source={require('../../assets/splash/Group 3.png')}
          style={illustrationStyle(ILLUSTRATION_ASPECT.group3)}
          resizeMode="contain"
        />
      </View>

      <View style={splashStyles.bottomSection}>
        <View style={splashStyles.textSection}>
          <Text style={splashStyles.title}>Get Started Today</Text>
          <Text style={splashStyles.subtitle}>
            Get started now to take control of your health.
          </Text>
        </View>

        <View style={splashStyles.paginationContainer}>
          <View style={splashStyles.dot} />
          <View style={splashStyles.dot} />
          <View style={[splashStyles.dot, splashStyles.dotActive]} />
        </View>

        <TouchableOpacity
          style={splashStyles.button}
          activeOpacity={0.8}
          onPress={finish}
        >
          <Text style={splashStyles.buttonText}>Let&apos;s Get Started</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
