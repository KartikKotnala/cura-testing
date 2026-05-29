import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Screen,
  Text,
  Input,
  Button,
  Logo,
  FormSection,
  RoleToggle,
} from '../../src/components/ui';
import { useAuth } from '../../src/context/AuthContext';
import type { UserRole } from '../../src/types';
import { spacing, motion } from '../../src/theme/tokens';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('patient');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
      await login({
        email: email.trim().toLowerCase(),
        password,
        role,
      });
      router.replace('/(app)');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.content}>
        <View style={styles.header}>
          <Logo />
        </View>

        <FormSection>
          <Text variant="title" style={styles.center}>
            Welcome Back
          </Text>
          <Text variant="subtitle" style={styles.center}>
            Log in to manage your medical summary
          </Text>

          <RoleToggle value={role} onChange={setRole} />

          {error ? (
            <Text variant="subtitle" error style={styles.center}>
              {error}
            </Text>
          ) : null}

          <Input
            label="Email Address"
            placeholder="enter your email"
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              setError('');
            }}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <Input
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={(t) => {
              setPassword(t);
              setError('');
            }}
            secureTextEntry
          />

          <Button title="Sign In" onPress={handleLogin} loading={loading} />
        </FormSection>

        <TouchableOpacity
          style={styles.link}
          onPress={() => router.push('/(auth)/signup')}
          activeOpacity={motion.pressOpacity}
        >
          <Text variant="link" style={styles.center}>
            Don&apos;t have an account?{' '}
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
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center' },
  header: {
    alignItems: 'flex-start',
    marginBottom: spacing.slide,
  },
  center: { textAlign: 'center', marginBottom: spacing.md },
  link: { marginTop: spacing.lg, alignItems: 'center' },
  knowUs: {
    marginTop: spacing.base,
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: spacing.lg,
  },
});
