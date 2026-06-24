import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Text, Card, ComingSoon } from '../../../src/components/ui';
import { palette, spacing, radius } from '../../../src/theme/tokens';

export default function InsightsTab() {
  return (
    <Screen scroll edges={['top']}>
      <View style={styles.header}>
        <Text variant="title">AI Insights</Text>
        <Text variant="subtitle">Understand your health better with AI.</Text>
      </View>

      <View style={styles.content}>
        
        {/* AI Health Summary */}
        <Card variant="outline" style={styles.highlightCard}>
          <View style={styles.titleRow}>
            <Ionicons name="sparkles" size={20} color={palette.primary} />
            <Text style={styles.sectionTitle}>AI Health Summary</Text>
          </View>
          <Text style={styles.aiText}>
            Based on your records, your cardiovascular health is stable. We noticed your recent lipid profile showed high cholesterol. It is recommended to maintain a low-sodium diet and continue your daily 30-minute walks.
          </Text>
          <Text style={styles.disclaimer}>* AI summary does not replace professional medical advice.</Text>
        </Card>

        {/* AI Report Explanation */}
        <ComingSoon 
          title="Report Explanation" 
          description="Upload complex lab reports and get them explained in simple terms." 
        />

        {/* AI Scan Analysis */}
        <ComingSoon 
          title="Scan Analysis" 
          description="Instant AI-assisted initial analysis for X-Rays, MRIs, and skin lesions." 
        />

        {/* Health Trends */}
        <Card>
          <View style={styles.titleRow}>
            <Ionicons name="trending-up" size={20} color={palette.success} />
            <Text style={[styles.sectionTitle, { color: palette.textDark }]}>Health Trends</Text>
          </View>
          <View style={styles.trendRow}>
            <Text style={styles.trendLabel}>Resting Heart Rate</Text>
            <Text style={styles.trendValueSuccess}>Improving (-2 bpm)</Text>
          </View>
          <View style={styles.trendRow}>
            <Text style={styles.trendLabel}>Cholesterol Levels</Text>
            <Text style={styles.trendValueWarning}>Needs Attention (+10%)</Text>
          </View>
        </Card>

        {/* Risk Indicators */}
        <Card>
          <View style={styles.titleRow}>
            <Ionicons name="warning-outline" size={20} color={palette.warning} />
            <Text style={[styles.sectionTitle, { color: palette.textDark }]}>Risk Indicators</Text>
          </View>
          <Text style={styles.aiText}>
            No severe critical risks identified in your recent history. However, monitor your lipid profile in the next 3 months.
          </Text>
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
  highlightCard: {
    backgroundColor: palette.accentLight,
    borderColor: palette.primary,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: palette.primaryDark,
  },
  aiText: {
    fontSize: 14,
    color: palette.textDark,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  disclaimer: {
    fontSize: 11,
    color: palette.textLight,
    fontStyle: 'italic',
  },
  trendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: palette.grey,
  },
  trendLabel: {
    fontSize: 14,
    color: palette.textDark,
  },
  trendValueSuccess: {
    fontSize: 14,
    fontWeight: 'bold',
    color: palette.success,
  },
  trendValueWarning: {
    fontSize: 14,
    fontWeight: 'bold',
    color: palette.warning,
  },
});
