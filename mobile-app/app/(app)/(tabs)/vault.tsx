import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Text, Card, Input } from '../../../src/components/ui';
import { palette, spacing, radius } from '../../../src/theme/tokens';

const CATEGORIES = [
  { id: 'blood', name: 'Blood Reports', icon: 'water-outline' },
  { id: 'prescriptions', name: 'Prescriptions', icon: 'medical-outline' },
  { id: 'xray', name: 'X-Rays', icon: 'body-outline' },
  { id: 'mri', name: 'MRI', icon: 'scan-outline' },
  { id: 'ct', name: 'CT Scan', icon: 'aperture-outline' },
  { id: 'vaccines', name: 'Vaccination', icon: 'shield-checkmark-outline' },
  { id: 'notes', name: 'Consultation', icon: 'document-text-outline' },
  { id: 'discharge', name: 'Discharge', icon: 'exit-outline' },
];

export default function VaultTab() {
  return (
    <Screen scroll edges={['top']}>
      <View style={styles.header}>
        <Text variant="title">Medical Vault</Text>
        <Text variant="subtitle">Securely store and manage your records.</Text>
      </View>

      <View style={styles.content}>
        
        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.actionButton, styles.uploadBtn]} activeOpacity={0.8}>
            <Ionicons name="cloud-upload-outline" size={24} color={palette.white} />
            <Text style={styles.actionText}>Upload Record</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.scanBtn]} activeOpacity={0.8}>
            <Ionicons name="camera-outline" size={24} color={palette.primary} />
            <Text style={[styles.actionText, { color: palette.primary }]}>Scan Document</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={palette.textLight} style={styles.searchIcon} />
          <Text style={styles.searchPlaceholder}>Search records, dates, doctors...</Text>
        </View>

        {/* Categories Grid */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <View style={styles.grid}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryCard} activeOpacity={0.7}>
              <View style={styles.iconWrapper}>
                <Ionicons name={cat.icon as any} size={24} color={palette.primary} />
              </View>
              <Text style={styles.categoryName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Uploads */}
        <Text style={styles.sectionTitle}>Recent Uploads</Text>
        <Card variant="outline" style={styles.recordCard}>
          <View style={styles.recordIcon}>
            <Ionicons name="document-outline" size={24} color={palette.textLight} />
          </View>
          <View style={styles.recordInfo}>
            <Text style={styles.recordTitle}>Apollo_Discharge_Summary.pdf</Text>
            <Text style={styles.recordMeta}>Dr. Sharma • Oct 12, 2025</Text>
          </View>
          <Ionicons name="ellipsis-vertical" size={20} color={palette.textLight} />
        </Card>
        
        <Card variant="outline" style={styles.recordCard}>
          <View style={styles.recordIcon}>
            <Ionicons name="image-outline" size={24} color={palette.textLight} />
          </View>
          <View style={styles.recordInfo}>
            <Text style={styles.recordTitle}>Chest_XRay_Scan.jpg</Text>
            <Text style={styles.recordMeta}>City Imaging • Sep 04, 2025</Text>
          </View>
          <Ionicons name="ellipsis-vertical" size={20} color={palette.textLight} />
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
    paddingBottom: 100, // Make room for tab bar
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    gap: 8,
  },
  uploadBtn: {
    backgroundColor: palette.primary,
  },
  scanBtn: {
    backgroundColor: palette.accentLight,
    borderWidth: 1,
    borderColor: palette.primary,
  },
  actionText: {
    color: palette.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.surfaceMuted,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.lg,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchPlaceholder: {
    color: palette.textLight,
    fontSize: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: palette.textDark,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.base,
  },
  categoryCard: {
    width: '23%', // 4 columns with gap
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  iconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: palette.accentLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  categoryName: {
    fontSize: 11,
    color: palette.textDark,
    textAlign: 'center',
    fontWeight: '500',
  },
  recordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  recordIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: palette.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  recordInfo: {
    flex: 1,
  },
  recordTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.textDark,
    marginBottom: 2,
  },
  recordMeta: {
    fontSize: 12,
    color: palette.textLight,
  },
});
