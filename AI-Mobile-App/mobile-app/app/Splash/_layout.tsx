import { Stack } from 'expo-router';
import { motion } from '../../src/theme/tokens';

export default function SplashLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: motion.screenAnimation,
        animationDuration: motion.screenTransitionMs,
      }}
    />
  );
}
