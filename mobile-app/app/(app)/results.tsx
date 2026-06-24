import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { palette, radius, spacing, motion } from '../../src/theme/tokens';

type ScanStatus = 'normal' | 'review' | 'critical';

const STATUS_CONFIG: Record<
  ScanStatus,
  { icon: keyof typeof Ionicons.glyphMap; color: string; bg: string; border: string; label: string; message: string }
> = {
  normal: {
    icon: 'checkmark-circle',
    color: palette.success,
    bg: palette.successBg,
    border: palette.successBorder,
    label: 'No Significant Findings',
    message: 'Your scan appears within normal parameters. Keep up the healthy lifestyle!',
  },
  review: {
    icon: 'alert-circle',
    color: palette.warning,
    bg: palette.warningBg,
    border: '#F5CBA7',
    label: 'Requires Review',
    message: 'Some areas require closer examination. We recommend a follow-up consultation.',
  },
  critical: {
    icon: 'close-circle',
    color: palette.danger,
    bg: palette.dangerBg,
    border: '#F5B7B1',
    label: 'Critical Finding',
    message: 'Please consult a healthcare professional as soon as possible.',
  },
};

const DETAIL_ROWS = [
  { label: 'Analysis Model', value: 'CURA Vision v2.1' },
  { label: 'Processing Time', value: '1.4 seconds' },
  { label: 'Image Quality', value: 'High' },
];

export default function ResultsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    type?: string;
    date?: string;
    status?: string;
    confidence?: string;
  }>();

  const scanType = params.type ?? 'Medical Scan';
  const scanDate = params.date ?? new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const status = (params.status ?? 'normal') as ScanStatus;
  const confidence = parseFloat(params.confidence ?? '94.2');

  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.normal;

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => router.back()}
          activeOpacity={motion.pressOpacity}
        >
          <Ionicons name="chevron-back" size={18} color={palette.textDark} />
        </TouchableOpacity>
        <View style={styles.headerCopy}>
          <Text style={styles.title}>AI Analysis Results</Text>
          <Text style={styles.subtitle}>{scanType} · {scanDate}</Text>
        </View>
        <TouchableOpacity style={styles.iconBtn} activeOpacity={motion.pressOpacity}>
          <Ionicons name="share-outline" size={16} color={palette.textDark} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Status banner */}
        <View
          style={[
            styles.banner,
            { backgroundColor: cfg.bg, borderColor: cfg.border },
          ]}
        >
          <Ionicons name={cfg.icon} size={24} color={cfg.color} />
          <View style={styles.bannerCopy}>
            <Text style={[styles.bannerTitle, { color: cfg.color }]}>{cfg.label}</Text>
            <Text style={styles.bannerText}>{cfg.message}</Text>
          </View>
        </View>

        {/* Confidence Score */}
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Confidence Score</Text>
            <Text style={[styles.bigScore, { color: cfg.color }]}>
              {confidence.toFixed(1)}%
            </Text>
          </View>
          <View style={styles.track}>
            <View
              style={[
                styles.fill,
                { width: `${confidence}%`, backgroundColor: cfg.color },
              ]}
            />
          </View>
          <Text style={styles.trackHint}>
            {confidence >= 90 ? 'High confidence' : confidence >= 70 ? 'Moderate confidence' : 'Low confidence'} — AI model certainty
          </Text>
        </View>

        {/* Scan details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Scan Details</Text>
          {DETAIL_ROWS.map((row) => (
            <View key={row.label} style={styles.detailRow}>
              <Text style={styles.detailLabel}>{row.label}</Text>
              <Text style={styles.detailValue}>{row.value}</Text>
            </View>
          ))}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Scan Type</Text>
            <Text style={styles.detailValue}>{scanType}</Text>
          </View>
          <View style={[styles.detailRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.detailLabel}>Date</Text>
            <Text style={styles.detailValue}>{scanDate}</Text>
          </View>
        </View>

        {/* Recommendations */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recommendations</Text>
          {status === 'normal' && (
            <>
              <RecommendRow icon="checkmark-circle" color={palette.success} text="Continue regular health monitoring." />
              <RecommendRow icon="calendar-outline" color={palette.primary} text="Schedule your next scan in 12 months." />
            </>
          )}
          {status === 'review' && (
            <>
              <RecommendRow icon="alert-circle" color={palette.warning} text="Consult your doctor within 2 weeks." />
              <RecommendRow icon="document-text-outline" color={palette.primary} text="Bring this report to your appointment." />
            </>
          )}
          {status === 'critical' && (
            <>
              <RecommendRow icon="call" color={palette.danger} text="Contact a healthcare professional immediately." />
              <RecommendRow icon="navigate" color={palette.primary} text="Visit the nearest clinic or ER if symptoms worsen." />
            </>
          )}
        </View>

        {/* Actions */}
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.replace('/(app)/(tabs)/history')}
          activeOpacity={motion.pressOpacity}
        >
          <Ionicons name="save-outline" size={18} color={palette.white} />
          <Text style={styles.primaryBtnText}>Save to Records</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => router.replace('/(app)/(tabs)')}
          activeOpacity={motion.pressOpacity}
        >
          <Text style={styles.secondaryBtnText}>Back to Dashboard</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function RecommendRow({
  icon,
  color,
  text,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  text: string;
}) {
  return (
    <View style={recStyles.row}>
      <Ionicons name={icon} size={16} color={color} />
      <Text style={recStyles.text}>{text}</Text>
    </View>
  );
}

const recStyles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginTop: 12 },
  text: { flex: 1, fontSize: 14, color: palette.textDark, lineHeight: 20 },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.base,
    gap: spacing.md,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: palette.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCopy: { flex: 1 },
  title: { fontSize: 18, fontWeight: '800', color: palette.textDark },
  subtitle: { fontSize: 12, color: palette.textLight, marginTop: 2 },
  content: { paddingHorizontal: spacing.screen, paddingBottom: 40, gap: spacing.lg },
  banner: {
    flexDirection: 'row',
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.base,
    alignItems: 'flex-start',
  },
  bannerCopy: { flex: 1 },
  bannerTitle: { fontSize: 15, fontWeight: '700' },
  bannerText: { fontSize: 14, color: palette.textDark, marginTop: 4, lineHeight: 20 },
  card: {
    borderWidth: 1,
    borderColor: palette.grey,
    borderRadius: radius.lg,
    padding: spacing.base,
  },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  cardLabel: { fontSize: 14, fontWeight: '700', color: palette.textDark },
  cardTitle: { fontSize: 15, fontWeight: '700', color: palette.textDark, marginBottom: 4 },
  bigScore: { fontSize: 26, fontWeight: '800' },
  track: { height: 8, borderRadius: 4, backgroundColor: palette.surfaceMuted, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
  trackHint: { fontSize: 12, color: palette.textLight, marginTop: 6 },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: palette.grey,
  },
  detailLabel: { fontSize: 14, color: palette.textLight },
  detailValue: { fontSize: 14, fontWeight: '600', color: palette.textDark },
  primaryBtn: {
    height: 56,
    borderRadius: radius.button,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  primaryBtnText: { fontSize: 16, fontWeight: '700', color: palette.white },
  secondaryBtn: {
    height: 50,
    borderRadius: radius.button,
    borderWidth: 1,
    borderColor: palette.grey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: { fontSize: 16, fontWeight: '600', color: palette.textDark },
});
