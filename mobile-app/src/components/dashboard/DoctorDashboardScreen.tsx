import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { palette, radius, shadows, spacing } from '../../theme/tokens';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/strings';
import { useDoctorDashboard } from '../../hooks/useDoctorDashboard';

const DOCTOR_BG = '#1A2D3D';
const DOCTOR_CARD = '#243547';
const DOCTOR_BORDER = '#334D63';
const DOCTOR_TEXT = '#FFFFFF';
const DOCTOR_MUTED = '#8BAABF';
const DOCTOR_ACCENT = '#29C3F3';

function StatusPill({ status }: { status: 'review' | 'critical' | 'normal' }) {
  const map = {
    normal: { color: palette.success, bg: '#EAFAF1', label: 'Normal' },
    review: { color: '#E67E22', bg: '#FEF9E7', label: 'Review' },
    critical: { color: palette.danger, bg: '#FDEDEC', label: 'Critical' },
  };
  const cfg = map[status] ?? map.normal;
  return (
    <View style={[pillStyles.pill, { backgroundColor: cfg.bg }]}>
      <Text style={[pillStyles.text, { color: cfg.color }]}>{cfg.label}</Text>
    </View>
  );
}

const pillStyles = StyleSheet.create({
  pill: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 20 },
  text: { fontSize: 11, fontWeight: '700' },
});

export function DoctorDashboardScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const router = useRouter();
  const { data, loading, refresh } = useDoctorDashboard();

  const displayName = user?.name ?? 'Doctor';
  const initials = getInitials(displayName);

  const now = new Date();
  const dateLabel = now.toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long',
  });

  return (
    <View style={styles.root}>
      {/* ── Dark header ── */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.dateText}>{dateLabel}</Text>
            <Text style={styles.greet}>Dr. {displayName}</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="notifications-outline" size={18} color={DOCTOR_TEXT} />
              {data.pendingReviews > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{data.pendingReviews}</Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.avatar}
              onPress={() => router.navigate('/(app)/(tabs)/profile')}
            >
              <Text style={styles.avatarText}>{initials}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stat cards row */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.statsRow}
        >
          {[
            { icon: 'time-outline' as const, value: data.pendingReviews, label: 'Pending Reviews', urgent: data.pendingReviews > 0 },
            { icon: 'people-outline' as const, value: data.patientsSeenToday, label: 'Seen Today', urgent: false },
            { icon: 'person-outline' as const, value: data.totalPatients, label: 'Total Patients', urgent: false },
          ].map((s) => (
            <View key={s.label} style={[styles.statCard, s.urgent && styles.statCardUrgent]}>
              <View style={styles.statIconRow}>
                <Ionicons name={s.icon} size={16} color={s.urgent ? palette.danger : DOCTOR_ACCENT} />
                {s.urgent && <View style={styles.urgentDot} />}
              </View>
              <Text style={[styles.statValue, s.urgent && { color: palette.danger }]}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* ── Body ── */}
      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} tintColor={DOCTOR_ACCENT} />
        }
      >
        {/* Review Queue */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Review Queue</Text>
          {data.pendingReviews > 0 && (
            <View style={styles.urgentBadge}>
              <Text style={styles.urgentBadgeText}>{data.pendingReviews} pending</Text>
            </View>
          )}
        </View>

        {data.recentReviewQueue.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.reviewCard,
              item.status === 'critical' && styles.reviewCardCritical,
            ]}
            activeOpacity={0.8}
            onPress={() =>
              router.push({
                pathname: '/(app)/results',
                params: {
                  type: item.scanType,
                  date: item.date,
                  status: item.status,
                  confidence: item.confidence.toString(),
                },
              })
            }
          >
            <View
              style={[
                styles.reviewIconBox,
                {
                  backgroundColor:
                    item.status === 'critical' ? '#FDEDEC' : '#FEF9E7',
                },
              ]}
            >
              <Ionicons
                name={item.status === 'critical' ? 'close-circle' : 'alert-circle'}
                size={20}
                color={item.status === 'critical' ? palette.danger : '#E67E22'}
              />
            </View>
            <View style={styles.reviewBody}>
              <Text style={styles.reviewPatient}>{item.patientName}</Text>
              <Text style={styles.reviewScan}>
                {item.scanType} · {item.date}
              </Text>
              <Text style={styles.reviewConf}>{item.confidence}% confidence</Text>
            </View>
            <View style={styles.reviewRight}>
              <StatusPill status={item.status} />
              <Ionicons
                name="chevron-forward"
                size={14}
                color={palette.textLight}
                style={{ marginTop: 6 }}
              />
            </View>
          </TouchableOpacity>
        ))}

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {[
            { icon: 'scan-outline' as const, label: 'New Scan', route: '/(app)/(tabs)/scan' },
            { icon: 'folder-open-outline' as const, label: 'Records', route: '/(app)/(tabs)/history' },
            { icon: 'stats-chart-outline' as const, label: 'Analytics', route: null },
            { icon: 'chatbubble-outline' as const, label: 'Messages', route: null },
          ].map((a) => (
            <TouchableOpacity
              key={a.label}
              style={styles.actionCard}
              activeOpacity={0.8}
              onPress={() => a.route && router.navigate(a.route as any)}
            >
              <View style={styles.actionIcon}>
                <Ionicons name={a.icon} size={22} color={DOCTOR_ACCENT} />
              </View>
              <Text style={styles.actionLabel}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Patient List */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Patients</Text>
          <TouchableOpacity onPress={() => router.navigate('/(app)/(tabs)/history')}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        {data.patients.map((p) => {
          const initials2 = getInitials(p.name);
          return (
            <TouchableOpacity key={p.id} style={styles.patientRow} activeOpacity={0.8}>
              <View style={styles.patientAvatar}>
                <Text style={styles.patientAvatarText}>{initials2}</Text>
              </View>
              <View style={styles.patientBody}>
                <Text style={styles.patientName}>{p.name}</Text>
                <Text style={styles.patientEmail}>{p.email}</Text>
                {p.lastScan && (
                  <Text style={styles.patientLastScan}>Last scan: {p.lastScan}</Text>
                )}
              </View>
              <View style={styles.patientRight}>
                {p.status && <StatusPill status={p.status} />}
                {p.healthScore !== undefined && (
                  <Text style={styles.patientScore}>{p.healthScore}/100</Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.surfaceMuted },

  /* Header */
  header: {
    backgroundColor: DOCTOR_BG,
    paddingHorizontal: spacing.screen,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  dateText: { fontSize: 12, color: DOCTOR_MUTED, fontWeight: '500' },
  greet: { fontSize: 22, fontWeight: '800', color: DOCTOR_TEXT, marginTop: 2 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: DOCTOR_CARD,
    alignItems: 'center', justifyContent: 'center',
  },
  badge: {
    position: 'absolute', top: 6, right: 6,
    minWidth: 16, height: 16, borderRadius: 8,
    backgroundColor: palette.danger,
    alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { fontSize: 9, fontWeight: '800', color: DOCTOR_TEXT },
  avatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: DOCTOR_ACCENT,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: DOCTOR_BG, fontWeight: '800', fontSize: 14 },
  statsRow: { gap: 12 },
  statCard: {
    backgroundColor: DOCTOR_CARD,
    borderWidth: 1, borderColor: DOCTOR_BORDER,
    borderRadius: radius.lg,
    padding: spacing.base,
    minWidth: 110,
  },
  statCardUrgent: { borderColor: palette.danger },
  statIconRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  urgentDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.danger },
  statValue: { fontSize: 26, fontWeight: '800', color: DOCTOR_TEXT },
  statLabel: { fontSize: 11, color: DOCTOR_MUTED, marginTop: 2 },

  /* Body */
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: spacing.screen, paddingTop: 20, gap: spacing.lg },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: palette.textDark },
  urgentBadge: {
    backgroundColor: '#FDEDEC', paddingHorizontal: 10, paddingVertical: 3,
    borderRadius: 20,
  },
  urgentBadgeText: { fontSize: 11, fontWeight: '700', color: palette.danger },
  seeAll: { fontSize: 13, fontWeight: '600', color: DOCTOR_ACCENT },

  /* Review queue */
  reviewCard: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: palette.white,
    borderWidth: 1, borderColor: palette.grey,
    borderRadius: radius.lg, padding: spacing.base, gap: spacing.md,
  },
  reviewCardCritical: { borderColor: '#F5B7B1', backgroundColor: '#FFFAFA' },
  reviewIconBox: {
    width: 40, height: 40, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  reviewBody: { flex: 1 },
  reviewPatient: { fontSize: 14, fontWeight: '700', color: palette.textDark },
  reviewScan: { fontSize: 12, color: palette.textLight, marginTop: 2 },
  reviewConf: { fontSize: 11, color: DOCTOR_ACCENT, fontWeight: '600', marginTop: 2 },
  reviewRight: { alignItems: 'flex-end' },

  /* Quick actions */
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actionCard: {
    width: '46%', backgroundColor: palette.white,
    borderWidth: 1, borderColor: palette.grey,
    borderRadius: radius.lg, padding: spacing.base,
    alignItems: 'center', gap: 8,
  },
  actionIcon: {
    width: 48, height: 48, borderRadius: radius.md,
    backgroundColor: '#E8F9FE', alignItems: 'center', justifyContent: 'center',
  },
  actionLabel: { fontSize: 13, fontWeight: '600', color: palette.textDark },

  /* Patient list */
  patientRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: palette.white, borderWidth: 1, borderColor: palette.grey,
    borderRadius: radius.lg, padding: spacing.md, gap: spacing.md,
  },
  patientAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: DOCTOR_BG, alignItems: 'center', justifyContent: 'center',
  },
  patientAvatarText: { color: DOCTOR_TEXT, fontWeight: '700', fontSize: 14 },
  patientBody: { flex: 1 },
  patientName: { fontSize: 14, fontWeight: '600', color: palette.textDark },
  patientEmail: { fontSize: 12, color: palette.textLight },
  patientLastScan: { fontSize: 11, color: palette.textLight, marginTop: 2 },
  patientRight: { alignItems: 'flex-end', gap: 4 },
  patientScore: { fontSize: 11, fontWeight: '700', color: DOCTOR_ACCENT },
});
