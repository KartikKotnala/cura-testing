import { Stack } from 'expo-router';
import { motion } from '../../src/theme/tokens';

export default function AuthLayout() {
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
