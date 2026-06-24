import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Switch } from 'react-native';
import { Screen, Text, Card, Input } from '../../src/components/ui';
import { palette, spacing, radius } from '../../src/theme/tokens';
import { Ionicons } from '@expo/vector-icons';

export default function EmergencyProfileScreen() {
  const [allowAccess, setAllowAccess] = useState(true);

  return (
    <Screen scroll edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text variant="title">Emergency Profile</Text>
        <Text variant="subtitle">Critical information for first responders.</Text>
      </View>

      <View style={styles.content}>
        
        {/* Toggle Access */}
        <Card style={styles.toggleCard}>
          <View style={styles.toggleRow}>
            <View style={styles.toggleInfo}>
              <Text style={styles.toggleTitle}>Allow Emergency Access</Text>
              <Text style={styles.toggleSubtitle}>Let first responders scan a QR code to view this profile.</Text>
            </View>
            <Switch
              value={allowAccess}
              onValueChange={setAllowAccess}
              trackColor={{ false: palette.grey, true: palette.danger }}
              thumbColor={palette.white}
            />
          </View>
        </Card>

        {/* QR Code Placeholder */}
        {allowAccess && (
          <View style={styles.qrContainer}>
            <Ionicons name="qr-code" size={100} color={palette.textDark} />
            <Text style={styles.qrText}>Scan for Emergency Info</Text>
          </View>
        )}

        {/* Form Fields Placeholder */}
        <Text style={styles.sectionTitle}>Medical Information</Text>
        
        <Input label="Blood Group" value="O+" editable={false} />
        <Input label="Allergies" value="Penicillin, Peanuts" editable={false} />
        <Input label="Current Medications" value="Lisinopril 10mg" editable={false} />
        <Input label="Chronic Conditions" value="Hypertension" editable={false} />
        
        <Text style={styles.sectionTitle}>Emergency Contacts</Text>
        <Input label="Primary Contact" value="Jane Doe (Spouse) - 555-0192" editable={false} />
        
        <Text style={styles.sectionTitle}>Organ Donor Status</Text>
        <Input label="Status" value="Registered Donor" editable={false} />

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
  toggleCard: {
    backgroundColor: palette.dangerBg,
    borderColor: palette.danger,
    borderWidth: 1,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleInfo: {
    flex: 1,
    paddingRight: spacing.md,
  },
  toggleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: palette.textDark,
  },
  toggleSubtitle: {
    fontSize: 12,
    color: palette.textLight,
    marginTop: 4,
  },
  qrContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: palette.surfaceMuted,
    borderRadius: radius.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: palette.grey,
    borderStyle: 'dashed',
  },
  qrText: {
    marginTop: spacing.md,
    color: palette.textDark,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: palette.textDark,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
});
