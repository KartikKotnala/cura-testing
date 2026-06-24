import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text as RNText,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { palette, radius, shadows, spacing } from '../../theme/tokens';
import { greetingForHour, getInitials } from '../../utils/strings';
import { useAuth } from '../../context/AuthContext';
import { useDashboard, statusColor, insightColors } from '../../hooks/useDashboard';
import type { ScanRecord, AiInsight } from '../../services/dashboardService';

const TAB_ROUTES = {
  scan: '/(app)/(tabs)/scan',
  history: '/(app)/(tabs)/history',
  profile: '/(app)/(tabs)/profile',
} as const;

const QUICK_ACTIONS = [
  { icon: 'medical' as const, label: 'AI Scan', filled: true, route: TAB_ROUTES.scan },
  { icon: 'heart' as const, label: 'Vitals', filled: false, route: TAB_ROUTES.history },
  { icon: 'pulse' as const, label: 'Records', filled: false, route: TAB_ROUTES.history },
  { icon: 'trending-up' as const, label: 'Insights', filled: false, route: null },
];

function SectionHeader({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <RNText style={styles.sectionTitle}>{title}</RNText>
      {action ? (
        <TouchableOpacity style={styles.sectionAction} onPress={onAction} activeOpacity={0.7}>
          <RNText style={styles.sectionActionText}>{action}</RNText>
          <Ionicons name="chevron-forward" size={14} color={palette.primary} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const router = useRouter();
  const { data, loading, refresh } = useDashboard();

  const displayName = user?.name ?? 'Guest';
  const initials = getInitials(displayName);
  const score = data.healthScore;

  return (
    <View style={styles.root}>
      {/* ── Header ── */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <View style={styles.headerRow}>
          <View>
            <RNText style={styles.greeting}>{greetingForHour()}</RNText>
            <RNText style={styles.userName}>{displayName}</RNText>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconBtn} activeOpacity={0.8}>
              <Ionicons name="notifications-outline" size={18} color={palette.textDark} />
              <View style={styles.notifDot} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.avatar}
              activeOpacity={0.8}
              onPress={() => router.navigate(TAB_ROUTES.profile)}
            >
              <RNText style={styles.avatarText}>{initials}</RNText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Health Score Card */}
        <View style={[styles.scoreCard, shadows.primaryButton]}>
          <View style={styles.scoreRow}>
            <View style={styles.scoreCopy}>
              <RNText style={styles.scoreLabel}>Overall Health Score</RNText>
              <RNText style={styles.scoreValue}>
                {score}
                <RNText style={styles.scoreMax}>/100</RNText>
              </RNText>
              <RNText style={styles.scoreHint}>{data.healthScoreHint}</RNText>
            </View>
            <View style={styles.scoreIconRing}>
              <Ionicons name="heart" size={28} color={palette.white} />
            </View>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${score}%` }]} />
          </View>
        </View>
      </View>

      {/* ── Scrollable body ── */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refresh}
            tintColor={palette.primary}
          />
        }
      >
        {/* Quick Actions */}
        <SectionHeader title="Quick Actions" />
        <View style={styles.quickGrid}>
          {QUICK_ACTIONS.map((action) => (
            <TouchableOpacity
              key={action.label}
              style={styles.quickItem}
              activeOpacity={0.8}
              onPress={() => {
                if (action.route) router.navigate(action.route);
              }}
            >
              <View
                style={[
                  styles.quickIcon,
                  action.filled ? styles.quickIconFilled : styles.quickIconMuted,
                ]}
              >
                <Ionicons
                  name={action.icon}
                  size={22}
                  color={action.filled ? palette.white : palette.primary}
                />
              </View>
              <RNText style={styles.quickLabel}>{action.label}</RNText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Health Metrics */}
        <SectionHeader
          title="Health Summary"
          action="View all"
          onAction={() => router.navigate(TAB_ROUTES.history)}
        />
        <View style={styles.metricsRow}>
          {data.metrics.map((m) => (
            <View key={m.label} style={styles.metricCard}>
              <View style={styles.metricTop}>
                <Ionicons
                  name={m.label === 'Heart Rate' ? 'heart' : 'pulse'}
                  size={16}
                  color={palette.primary}
                />
                <RNText
                  style={[
                    styles.trend,
                    { color: m.trendUp ? palette.success : palette.warning },
                  ]}
                >
                  {m.trend}
                </RNText>
              </View>
              <RNText style={styles.metricValue}>
                {m.value}
                <RNText style={styles.metricUnit}> {m.unit}</RNText>
              </RNText>
              <RNText style={styles.metricLabel}>{m.label}</RNText>
            </View>
          ))}
        </View>

        {/* Recent Scans */}
        <SectionHeader
          title="Recent Scans"
          action="See all"
          onAction={() => router.navigate(TAB_ROUTES.history)}
        />
        {data.recentScans.map((scan: ScanRecord) => (
          <TouchableOpacity
            key={scan.id}
            style={styles.scanRow}
            activeOpacity={0.8}
            onPress={() =>
              router.push({
                pathname: '/(app)/results',
                params: {
                  type: scan.type,
                  date: scan.date,
                  status: scan.status,
                  confidence: scan.confidence?.toString() ?? '0',
                },
              })
            }
          >
            <View
              style={[
                styles.scanIcon,
                {
                  backgroundColor:
                    scan.status === 'normal' ? palette.accentLight : palette.warningBg,
                },
              ]}
            >
              <Ionicons name="medical" size={18} color={palette.primary} />
            </View>
            <View style={styles.scanBody}>
              <RNText style={styles.scanTitle}>{scan.type}</RNText>
              <View style={styles.scanDateRow}>
                <Ionicons name="time-outline" size={11} color={palette.textLight} />
                <RNText style={styles.scanDate}>{scan.date}</RNText>
              </View>
            </View>
            <RNText
              style={[
                styles.scanStatus,
                { color: statusColor(scan.status) },
              ]}
            >
              {scan.status === 'normal'
                ? 'Normal'
                : scan.status === 'review'
                ? 'Review'
                : 'Critical'}
            </RNText>
            <Ionicons name="chevron-forward" size={14} color={palette.textLight} />
          </TouchableOpacity>
        ))}

        {/* AI Insights */}
        <View style={styles.insightsHeader}>
          <RNText style={styles.sectionTitle}>AI Insights</RNText>
          <View style={styles.badge}>
            <RNText style={styles.badgeText}>{data.insights.length} new</RNText>
          </View>
        </View>
        {data.insights.map((insight: AiInsight) => {
          const { color, bg } = insightColors(insight.severity);
          return (
            <TouchableOpacity key={insight.id} style={styles.insightRow} activeOpacity={0.8}>
              <View style={[styles.insightIcon, { backgroundColor: bg }]}>
                <Ionicons name={insight.icon as any} size={16} color={color} />
              </View>
              <RNText style={styles.insightText}>{insight.text}</RNText>
              <Ionicons name="chevron-forward" size={14} color={palette.textLight} />
            </TouchableOpacity>
          );
        })}

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.white },
  header: {
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.base,
    backgroundColor: palette.white,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: { fontSize: 14, fontWeight: '500', color: palette.textLight },
  userName: { fontSize: 22, fontWeight: '800', color: palette.textDark, marginTop: 2 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: palette.danger,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: palette.white, fontWeight: '700', fontSize: 14 },
  scoreCard: {
    marginTop: spacing.base,
    borderRadius: radius.button,
    backgroundColor: palette.primary,
    padding: spacing.screen,
  },
  scoreRow: { flexDirection: 'row', justifyContent: 'space-between' },
  scoreCopy: { flex: 1 },
  scoreLabel: { fontSize: 14, fontWeight: '500', color: 'rgba(255,255,255,0.8)' },
  scoreValue: {
    fontSize: 36,
    fontWeight: '800',
    color: palette.white,
    lineHeight: 40,
    marginTop: 4,
  },
  scoreMax: { fontSize: 20, fontWeight: '600', opacity: 0.7 },
  scoreHint: { fontSize: 14, marginTop: 8, color: 'rgba(255,255,255,0.8)' },
  scoreIconRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    marginTop: spacing.base,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
  },
  progressFill: { height: 8, borderRadius: 4, backgroundColor: palette.white },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.screen,
    paddingBottom: 100,
    gap: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: palette.textDark },
  sectionAction: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  sectionActionText: { fontSize: 14, fontWeight: '500', color: palette.primary },
  quickGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  quickItem: { alignItems: 'center', width: '22%' },
  quickIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickIconFilled: { backgroundColor: palette.primary },
  quickIconMuted: { backgroundColor: palette.accentLight },
  quickLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: palette.textDark,
    textAlign: 'center',
  },
  metricsRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.lg },
  metricCard: {
    flex: 1,
    backgroundColor: palette.surfaceMuted,
    borderRadius: radius.lg,
    padding: spacing.base,
  },
  metricTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  trend: { fontSize: 12, fontWeight: '600' },
  metricValue: { fontSize: 22, fontWeight: '800', color: palette.textDark },
  metricUnit: { fontSize: 14, fontWeight: '500', color: palette.textLight },
  metricLabel: { fontSize: 12, color: palette.textLight, marginTop: 4 },
  scanRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.white,
    borderWidth: 1,
    borderColor: palette.grey,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  scanIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanBody: { flex: 1 },
  scanTitle: { fontSize: 14, fontWeight: '600', color: palette.textDark },
  scanDateRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  scanDate: { fontSize: 12, color: palette.textLight },
  scanStatus: { fontSize: 12, fontWeight: '600' },
  insightsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  badge: {
    backgroundColor: palette.accentLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.button,
  },
  badgeText: { fontSize: 12, fontWeight: '600', color: palette.primary },
  insightRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    backgroundColor: palette.white,
    borderWidth: 1,
    borderColor: palette.grey,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  insightIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightText: { flex: 1, fontSize: 14, color: palette.textDark, lineHeight: 22 },
});
