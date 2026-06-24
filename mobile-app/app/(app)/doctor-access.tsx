import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Text, Card, Input, Button } from '../../src/components/ui';
import { palette, spacing, radius } from '../../src/theme/tokens';

export default function DoctorAccessScreen() {
  const handleGrantAccess = () => {
    Alert.alert('Access Granted', 'The doctor will now be able to view your medical records.');
  };

  const handleRevoke = (name: string) => {
    Alert.alert('Revoke Access', `Are you sure you want to revoke access for ${name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Revoke', style: 'destructive' },
    ]);
  };

  return (
    <Screen scroll edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text variant="title">Doctor Access</Text>
        <Text variant="subtitle">Manage who can view your medical records.</Text>
      </View>

      <View style={styles.content}>
        
        {/* Grant New Access */}
        <Card variant="outline" style={styles.grantCard}>
          <Text style={styles.sectionTitle}>Grant New Access</Text>
          <Text style={styles.description}>
            Enter the unique Doctor ID provided by your physician to grant them access to your Vault and Timeline.
          </Text>
          
          <View style={styles.inputRow}>
            <View style={styles.inputWrapper}>
              <Input placeholder="e.g. DOC-12345" style={styles.input} />
            </View>
            <TouchableOpacity style={styles.grantBtn} onPress={handleGrantAccess} activeOpacity={0.8}>
              <Text style={styles.grantBtnText}>Grant</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Current Connections */}
        <Text style={styles.sectionTitle}>Connected Doctors</Text>
        
        <Card style={styles.doctorCard}>
          <View style={styles.doctorHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>Dr</Text>
            </View>
            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>Dr. Rajesh Sharma</Text>
              <Text style={styles.doctorSpecialty}>Cardiologist • Apollo Hospital</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.actionRow}>
            <Text style={styles.accessDate}>Access granted: Oct 12, 2025</Text>
            <TouchableOpacity onPress={() => handleRevoke('Dr. Rajesh Sharma')}>
              <Text style={styles.revokeText}>Revoke Access</Text>
            </TouchableOpacity>
          </View>
        </Card>

        <Card style={styles.doctorCard}>
          <View style={styles.doctorHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>Dr</Text>
            </View>
            <View style={styles.doctorInfo}>
              <Text style={styles.doctorName}>Dr. Sunita Gupta</Text>
              <Text style={styles.doctorSpecialty}>Orthopedic • City Clinic</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.actionRow}>
            <Text style={styles.accessDate}>Access granted: Jan 10, 2024</Text>
            <TouchableOpacity onPress={() => handleRevoke('Dr. Sunita Gupta')}>
              <Text style={styles.revokeText}>Revoke Access</Text>
            </TouchableOpacity>
          </View>
        </Card>

      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.base,
    paddingBottom: spacing.lg,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.xl,
  },
  grantCard: {
    backgroundColor: palette.accentLight,
    borderColor: palette.primary,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: palette.textDark,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: 14,
    color: palette.textDark,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  inputWrapper: {
    flex: 1,
  },
  input: {
    marginBottom: 0,
    backgroundColor: palette.white,
  },
  grantBtn: {
    backgroundColor: palette.primary,
    height: 48, // matching default input height
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  grantBtnText: {
    color: palette.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  doctorCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  doctorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    color: palette.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: palette.textDark,
  },
  doctorSpecialty: {
    fontSize: 13,
    color: palette.textLight,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: palette.grey,
    marginVertical: spacing.md,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  accessDate: {
    fontSize: 12,
    color: palette.textLight,
  },
  revokeText: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.danger,
  },
});
