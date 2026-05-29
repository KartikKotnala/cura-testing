import React from 'react';
import { Text, View, Image, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  SPLASH_COLORS,
  ILLUSTRATION_ASPECT,
  splashStyles,
  illustrationStyle,
} from '../../src/theme/splashLayout';

export default function Splash2() {
  const router = useRouter();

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
          source={require('../../assets/splash/Group 2.png')}
          style={illustrationStyle(ILLUSTRATION_ASPECT.group2)}
          resizeMode="contain"
        />
      </View>

      <View style={splashStyles.bottomSection}>
        <View style={splashStyles.textSection}>
          <Text style={splashStyles.title}>Track Your Vitals</Text>
          <Text style={splashStyles.subtitle}>
            Easily track medications, book doctor appointments, and monitor vitals
            in one place.
          </Text>
        </View>

        <View style={splashStyles.paginationContainer}>
          <View style={splashStyles.dot} />
          <View style={[splashStyles.dot, splashStyles.dotActive]} />
          <View style={splashStyles.dot} />
        </View>

        <TouchableOpacity
          style={splashStyles.button}
          activeOpacity={0.8}
          onPress={() => router.push('/Splash/Splash3')}
        >
          <Text style={splashStyles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
