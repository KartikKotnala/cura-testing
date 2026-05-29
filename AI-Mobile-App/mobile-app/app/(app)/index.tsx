import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Text, Button, Logo, FormSection } from '../../src/components/ui';
import { useAuth } from '../../src/context/AuthContext';
import { spacing } from '../../src/theme/tokens';

export default function AppHomeScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  return (
    <Screen keyboard={false}>
      <View style={styles.content}>
        <Logo />
        <FormSection>
          <Text variant="title" style={styles.left}>
            Hello, {user?.name ?? 'there'}
          </Text>
          <Text variant="subtitle" style={styles.left}>
            {user?.role === 'doctor' ? 'Doctor' : 'Patient'} dashboard — next phase.
          </Text>
        </FormSection>
        <Button
          title="Sign Out"
          variant="secondary"
          onPress={handleLogout}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, paddingTop: spacing.headerTop },
  left: { textAlign: 'left', marginBottom: spacing.md },
});
