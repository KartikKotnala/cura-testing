import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Text, Input, Button, RoleToggle } from '../../src/components/ui';
import { useAuth } from '../../src/context/AuthContext';
import type { UserRole } from '../../src/types';
import { spacing, motion, palette } from '../../src/theme/tokens';

const DOCTOR_BG = '#1A2D3D';
const DOCTOR_SURFACE = '#243547';
const DOCTOR_BORDER = '#334D63';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('patient');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isDoctor = role === 'doctor';

  const handleLogin = async () => {
    setError('');
    if (!email.trim() || !password) {
      setError('Please fill in all fields.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await login({ email: email.trim().toLowerCase(), password, role });
      router.replace('/(app)/(tabs)');
    } catch (e: any) {
      const msg: string = e instanceof Error ? e.message : 'Login failed.';
      // Give clear guidance for the most common failure modes
      if (msg.toLowerCase().includes('network') || msg.toLowerCase().includes('timeout') || msg.toLowerCase().includes('failed to fetch')) {
        setError('Cannot reach server. Make sure the backend is running and your device is on the same WiFi network.');
      } else if (msg.toLowerCase().includes('invalid email or password')) {
        setError('Incorrect email or password. Please try again.');
      } else if (msg.toLowerCase().includes('registered as')) {
        setError(msg); // role mismatch — pass through exactly
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <View style={[styles.root, isDoctor && { backgroundColor: DOCTOR_BG }]}>
      <StatusBar
        barStyle={isDoctor ? 'light-content' : 'dark-content'}
        backgroundColor={isDoctor ? DOCTOR_BG : palette.white}
      />
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Role toggle */}
            <RoleToggle value={role} onChange={setRole} isDoctor={isDoctor} />

            {/* Headline */}
            <Text
              variant="title"
              style={[styles.center, isDoctor && styles.textWhite]}
            >
              Welcome Back
            </Text>
            <Text
              variant="subtitle"
              style={[styles.center, styles.subtitleGap, isDoctor && styles.textMuted]}
            >
              {isDoctor
                ? 'Sign in to your clinical dashboard'
                : 'Log in to manage your medical summary'}
            </Text>

            {error ? (
              <Text
                variant="subtitle"
                error
                style={[styles.center, styles.subtitleGap]}
              >
                {error}
              </Text>
            ) : null}

            {/* Inputs */}
            <Input
              label="Email Address"
              placeholder="enter your email"
              value={email}
              onChangeText={(t) => { setEmail(t); setError(''); }}
              autoCapitalize="none"
              keyboardType="email-address"
              isDoctor={isDoctor}
            />
            <Input
              label="Password"
              placeholder="••••••••"
              value={password}
              onChangeText={(t) => { setPassword(t); setError(''); }}
              secureTextEntry
              isDoctor={isDoctor}
            />

            <Button title="Sign In" onPress={handleLogin} loading={loading} isDoctor={isDoctor} />

            <TouchableOpacity
              style={styles.link}
              onPress={() => router.push('/(auth)/signup')}
              activeOpacity={motion.pressOpacity}
            >
              <Text
                variant="link"
                style={[styles.center, isDoctor && styles.textMuted]}
              >
                {"Don't have an account? "}
                <Text variant="linkAccent">Sign Up</Text>
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.knowUs}
              onPress={() => router.replace('/Splash')}
              activeOpacity={motion.pressOpacity}
            >
              <Text variant="linkAccent">✨ Know Us</Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.white },
  safe: { flex: 1 },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.screen,
    paddingVertical: spacing.xl,
  },
  center: { textAlign: 'center' },
  subtitleGap: { marginBottom: spacing.lg },
  textWhite: { color: '#FFFFFF' },
  textMuted: { color: '#8BAABF' },
  link: { marginTop: spacing.lg, alignItems: 'center' },
  knowUs: {
    marginTop: spacing.base,
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: spacing.lg,
  },
});
