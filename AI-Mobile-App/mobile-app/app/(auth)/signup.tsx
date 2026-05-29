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

export default function SignupScreen() {
  const router = useRouter();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('patient');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
      await register({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role,
      });
      router.replace('/(app)');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Sign up failed. Try again.');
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
            Sign Up
          </Text>
          <Text variant="subtitle" style={styles.center}>
            Create your Cura account
          </Text>

          <RoleToggle value={role} onChange={setRole} />

          {error ? (
            <Text variant="subtitle" error style={styles.center}>
              {error}
            </Text>
          ) : null}

          <Input label="Full Name" placeholder="your name" value={name} onChangeText={setName} />
          <Input
            label="Email Address"
            placeholder="enter your email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
          <Input
            label="Password"
            placeholder="min. 6 characters"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <Button title="Create Account" onPress={handleSignup} loading={loading} />
        </FormSection>

        <TouchableOpacity
          style={styles.link}
          onPress={() => router.push('/(auth)/login')}
          activeOpacity={motion.pressOpacity}
        >
          <Text variant="link" style={styles.center}>
            Already have an account?{' '}
            <Text variant="linkAccent">Login</Text>
          </Text>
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
});
