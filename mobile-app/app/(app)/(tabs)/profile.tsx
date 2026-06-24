import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette, radius, shadows, spacing, motion } from '../../../src/theme/tokens';
import { useAuth } from '../../../src/context/AuthContext';
import { getInitials } from '../../../src/utils/strings';

interface SettingRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  danger?: boolean;
  toggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (v: boolean) => void;
  onPress?: () => void;
}

function SettingRow({
  icon,
  label,
  value,
  danger,
  toggle,
  toggleValue,
  onToggle,
  onPress,
}: SettingRowProps) {
  return (
    <TouchableOpacity
      style={styles.settingRow}
      onPress={onPress}
      activeOpacity={onPress ? motion.pressOpacity : 1}
      disabled={!onPress && !toggle}
    >
      <View
        style={[
          styles.settingIcon,
          { backgroundColor: danger ? '#FFF5F5' : palette.accentLight },
        ]}
      >
        <Ionicons name={icon} size={18} color={danger ? palette.danger : palette.primary} />
      </View>
      <Text style={[styles.settingLabel, danger && { color: palette.danger }]}>{label}</Text>
      {toggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: palette.grey, true: palette.primary }}
          thumbColor={palette.white}
        />
      ) : (
        <View style={styles.settingRight}>
          {value ? <Text style={styles.settingValue}>{value}</Text> : null}
          <Ionicons name="chevron-forward" size={16} color={palette.textLight} />
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function ProfileTab() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [alertsEnabled, setAlertsEnabled] = useState(true);

  const displayName = user?.name ?? 'Guest';
  const initials = getInitials(displayName);
  const email = user?.email ?? '';

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out of CURA?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Avatar card */}
        <View style={[styles.avatarCard, shadows.primaryButton]}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={styles.avatarInfo}>
            <Text style={styles.avatarName}>{displayName}</Text>
            <Text style={styles.avatarEmail}>{email}</Text>
          </View>
        </View>

        {/* Account settings */}
        <Text style={styles.sectionLabel}>Account</Text>
        <View style={styles.settingsGroup}>
          <SettingRow
            icon="person-outline"
            label="Personal Information"
            onPress={() => Alert.alert('Coming Soon', 'Edit personal information.')}
          />
          <SettingRow
            icon="medical-outline"
            label="Emergency Profile"
            onPress={() => router.push('/(app)/emergency-profile')}
          />
          <SettingRow
            icon="people-outline"
            label="Doctor Access"
            onPress={() => router.push('/(app)/doctor-access')}
          />
          <SettingRow
            icon="watch-outline"
            label="Health Connections"
            onPress={() => router.push('/(app)/health-connections')}
          />
        </View>

        <Text style={styles.sectionLabel}>Preferences</Text>
        <View style={styles.settingsGroup}>
          <SettingRow
            icon="notifications-outline"
            label="Notifications"
            toggle
            toggleValue={alertsEnabled}
            onToggle={setAlertsEnabled}
          />
          <SettingRow
            icon="shield-checkmark-outline"
            label="Privacy Settings"
            onPress={() => Alert.alert('Privacy', 'Your data is encrypted and never shared.')}
          />
        </View>

        <Text style={styles.sectionLabel}>App Settings</Text>
        <View style={styles.settingsGroup}>
          <SettingRow
            icon="settings-outline"
            label="App Settings"
            onPress={() => Alert.alert('App Settings', 'Configure app behavior.')}
          />
          <SettingRow
            icon="log-out-outline"
            label="Sign Out"
            danger
            onPress={handleLogout}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.white },
  header: { paddingHorizontal: spacing.screen, paddingBottom: spacing.base },
  title: { fontSize: 22, fontWeight: '800', color: palette.textDark },
  content: { paddingHorizontal: spacing.screen, paddingBottom: 100, gap: spacing.lg },
  avatarCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.primary,
    borderRadius: radius.lg,
    padding: spacing.base,
    gap: spacing.base,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: palette.white, fontWeight: '800', fontSize: 24 },
  avatarInfo: { flex: 1 },
  avatarName: { fontSize: 18, fontWeight: '700', color: palette.white },
  avatarEmail: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: palette.textLight, textTransform: 'uppercase', letterSpacing: 0.5 },
  settingsGroup: {
    borderWidth: 1,
    borderColor: palette.grey,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.base,
    gap: spacing.md,
    backgroundColor: palette.white,
    borderBottomWidth: 1,
    borderBottomColor: palette.grey,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: { flex: 1, fontSize: 14, fontWeight: '500', color: palette.textDark },
  settingRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  settingValue: { fontSize: 13, color: palette.textLight },
});
