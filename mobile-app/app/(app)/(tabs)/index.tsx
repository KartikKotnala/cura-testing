import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useAuth } from '../../../src/context/AuthContext';
import { Screen, Text, Card, ComingSoon } from '../../../src/components/ui';
import { palette, spacing } from '../../../src/theme/tokens';

export default function HomeTab() {
  const { user } = useAuth();

  return (
    <Screen scroll edges={['top']}>
      <View style={styles.header}>
        <Text variant="title">Hello, {user?.name?.split(' ')[0] || 'User'} 👋</Text>
        <Text variant="subtitle">Here is your health overview today.</Text>
      </View>

      <View style={styles.content}>
        
        {/* Health Overview */}
        <Card variant="elevated">
          <Text style={styles.sectionTitle}>Health Overview</Text>
          <View style={styles.row}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>98%</Text>
              <Text style={styles.statLabel}>Health Score</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>Normal</Text>
              <Text style={styles.statLabel}>Vitals</Text>
            </View>
          </View>
        </Card>

        {/* AI Health Summary Preview */}
        <Card>
          <Text style={styles.sectionTitle}>AI Health Summary</Text>
          <Text style={styles.aiText}>
            Your recent blood reports show improvements in cholesterol levels. No critical anomalies detected in your recent chest X-Ray. Continue your current medication plan.
          </Text>
        </Card>

        {/* Daily Health Metrics */}
        <Card>
          <Text style={styles.sectionTitle}>Daily Health Metrics</Text>
          <View style={styles.row}>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Heart Rate</Text>
              <Text style={styles.metricValue}>72 bpm</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Steps</Text>
              <Text style={styles.metricValue}>8,432</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Sleep</Text>
              <Text style={styles.metricValue}>7h 15m</Text>
            </View>
          </View>
        </Card>

        {/* Connected Devices */}
        <ComingSoon title="Connected Devices" description="Sync your smartwatches and health monitors." />

        {/* Active Tracking Plans */}
        <Card>
          <Text style={styles.sectionTitle}>Active Tracking Plans</Text>
          <View style={styles.planItem}>
            <Text style={styles.planName}>Blood Pressure Monitoring</Text>
            <Text style={styles.planStatus}>Dr. Smith • 2x Daily</Text>
          </View>
          <View style={styles.planItem}>
            <Text style={styles.planName}>Weight Tracking</Text>
            <Text style={styles.planStatus}>Self • Weekly</Text>
          </View>
        </Card>

        {/* Recent Medical Records */}
        <Card>
          <Text style={styles.sectionTitle}>Recent Medical Records</Text>
          <View style={styles.recordItem}>
            <Text style={styles.recordName}>Complete Blood Count (CBC)</Text>
            <Text style={styles.recordDate}>Today</Text>
          </View>
          <View style={styles.recordItem}>
            <Text style={styles.recordName}>Chest X-Ray</Text>
            <Text style={styles.recordDate}>2 days ago</Text>
          </View>
        </Card>

        {/* Upcoming Reminders */}
        <ComingSoon title="Upcoming Reminders" description="Medication and appointment reminders." />

        {/* Emergency Profile Status */}
        <Card variant="outline" style={styles.emergencyCard}>
          <Text style={styles.emergencyTitle}>Emergency Profile</Text>
          <Text style={styles.emergencyStatus}>Status: Complete & Active</Text>
          <Text style={styles.emergencyInfo}>First responders can access your critical info.</Text>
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: palette.textDark,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.sm,
    backgroundColor: palette.surfaceMuted,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: palette.primary,
  },
  statLabel: {
    fontSize: 12,
    color: palette.textLight,
    marginTop: 4,
  },
  aiText: {
    fontSize: 14,
    color: palette.textDark,
    lineHeight: 20,
    backgroundColor: palette.accentLight,
    padding: spacing.base,
    borderRadius: 8,
  },
  metric: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: palette.textLight,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: palette.textDark,
  },
  planItem: {
    marginBottom: spacing.sm,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: palette.grey,
  },
  planName: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.textDark,
  },
  planStatus: {
    fontSize: 12,
    color: palette.textLight,
    marginTop: 2,
  },
  recordItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  recordName: {
    fontSize: 14,
    color: palette.textDark,
  },
  recordDate: {
    fontSize: 12,
    color: palette.textLight,
  },
  emergencyCard: {
    borderColor: palette.danger,
    backgroundColor: palette.dangerBg,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: palette.danger,
  },
  emergencyStatus: {
    fontSize: 14,
    fontWeight: '600',
    color: palette.textDark,
    marginTop: 4,
  },
  emergencyInfo: {
    fontSize: 12,
    color: palette.textLight,
    marginTop: 4,
  },
});
