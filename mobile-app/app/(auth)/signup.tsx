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

export default function SignupScreen() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('patient');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isDoctor = role === 'doctor';

  const handleSignup = async () => {
    setError('');
    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      await register({ name: name.trim(), email: email.trim().toLowerCase(), password, role });
      router.replace('/(app)/(tabs)');
    } catch (e: any) {
      const msg: string = e instanceof Error ? e.message : 'Sign up failed.';
      if (msg.toLowerCase().includes('network') || msg.toLowerCase().includes('timeout') || msg.toLowerCase().includes('failed to fetch')) {
        setError('Cannot reach server. Make sure the backend is running and your device is on the same WiFi network.');
      } else if (msg.toLowerCase().includes('already registered') || msg.toLowerCase().includes('already exists')) {
        setError('An account with this email already exists. Try logging in instead.');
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
            <RoleToggle value={role} onChange={setRole} isDoctor={isDoctor} />

            <Text
              variant="title"
              style={[styles.center, isDoctor && styles.textWhite]}
            >
              {isDoctor ? 'Doctor Registration' : 'Sign Up'}
            </Text>
            <Text
              variant="subtitle"
              style={[styles.center, styles.subtitleGap, isDoctor && styles.textMuted]}
            >
              {isDoctor
                ? 'Create your clinical professional account'
                : 'Create your Cura account'}
            </Text>

            {error ? (
              <Text variant="subtitle" error style={[styles.center, styles.subtitleGap]}>
                {error}
              </Text>
            ) : null}

            <Input
              label="Full Name"
              placeholder="your name"
              value={name}
              onChangeText={setName}
              isDoctor={isDoctor}
            />
            <Input
              label="Email Address"
              placeholder="enter your email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              isDoctor={isDoctor}
            />
            <Input
              label="Password"
              placeholder="min. 6 characters"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              isDoctor={isDoctor}
            />

            <Button title="Create Account" onPress={handleSignup} loading={loading} isDoctor={isDoctor} />

            <TouchableOpacity
              style={styles.link}
              onPress={() => router.push('/(auth)/login')}
              activeOpacity={motion.pressOpacity}
            >
              <Text
                variant="link"
                style={[styles.center, isDoctor && styles.textMuted]}
              >
                {'Already have an account? '}
                <Text variant="linkAccent">Login</Text>
              </Text>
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
});
