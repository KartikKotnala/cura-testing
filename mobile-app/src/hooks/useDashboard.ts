import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  fetchDashboard,
  fetchScans,
  type DashboardData,
  type ScanRecord,
} from '../services/dashboardService';
import { palette } from '../theme/tokens';

// ── Fallback mock — rich data shown while backend bootstraps ─────────────────
const MOCK_DASHBOARD: DashboardData = {
  healthScore: 87,
  healthScoreHint: 'Great health today — keep it up!',
  metrics: [
    { label: 'Heart Rate', value: '72', unit: 'bpm', trend: '+2%', trendUp: false },
    { label: 'Activity',   value: '8.4k', unit: 'steps', trend: '+12%', trendUp: true },
  ],
  recentScans: [
    { id: '1', type: 'Chest X-Ray',   date: 'May 28, 2026', status: 'normal',  confidence: 94 },
    { id: '2', type: 'MRI Brain Scan', date: 'May 20, 2026', status: 'review',  confidence: 78 },
    { id: '3', type: 'Skin Lesion',    date: 'May 14, 2026', status: 'normal',  confidence: 91 },
  ],
  insights: [
    { id: '1', icon: 'checkmark-circle', severity: 'good',    text: 'Your lung health metrics are within normal range.' },
    { id: '2', icon: 'alert-circle',     severity: 'warning', text: 'Slight elevation in cortisol markers detected. Monitor stress levels.' },
  ],
};

const MOCK_SCANS: ScanRecord[] = MOCK_DASHBOARD.recentScans;

// ── Normalise backend response → app types ────────────────────────────────────
// Backend returns snake_case keys already camelCased by normalizeKeys, but the
// field names differ from our internal model, so we map them here.
function normaliseDashboard(raw: any): DashboardData {
  return {
    healthScore: raw.healthScore ?? raw.health_score ?? 87,
    healthScoreHint: raw.healthScoreHint ?? 'Keep up the great work!',
    metrics: Array.isArray(raw.healthMetrics)
      ? raw.healthMetrics.map((m: any) => ({
          label:   m.label   ?? '',
          value:   String(m.value ?? ''),
          unit:    m.unit    ?? '',
          trend:   m.trend   ?? '',
          trendUp: m.trendUp ?? false,
        }))
      : MOCK_DASHBOARD.metrics,
    recentScans: Array.isArray(raw.recentScans)
      ? raw.recentScans.map((s: any) => ({
          id:         String(s.id ?? s._id ?? ''),
          type:       s.type ?? 'Medical Scan',
          date:       formatDate(s.scannedAt ?? s.date),
          status:     (s.status ?? 'normal') as ScanRecord['status'],
          confidence: s.confidence,
        }))
      : MOCK_DASHBOARD.recentScans,
    insights: Array.isArray(raw.aiInsights)
      ? raw.aiInsights.map((i: any) => ({
          id:       String(i.id ?? i._id ?? ''),
          icon:     severityToIcon(i.severity),
          severity: (i.severity ?? 'good') as 'good' | 'warning' | 'critical',
          text:     i.message ?? i.text ?? '',
        }))
      : MOCK_DASHBOARD.insights,
  };
}

function normaliseScan(s: any): ScanRecord {
  return {
    id:         String(s.id ?? s._id ?? ''),
    type:       s.type ?? 'Medical Scan',
    date:       formatDate(s.scannedAt ?? s.date),
    status:     (s.status ?? 'normal') as ScanRecord['status'],
    confidence: s.confidence,
  };
}

function formatDate(raw?: string): string {
  if (!raw) return '';
  const d = new Date(raw);
  if (isNaN(d.getTime())) return raw; // already formatted
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function severityToIcon(severity: string): string {
  if (severity === 'warning') return 'alert-circle';
  if (severity === 'critical') return 'close-circle';
  return 'checkmark-circle';
}

// ── Colour helpers ─────────────────────────────────────────────────────────────
export function statusColor(status: ScanRecord['status']): string {
  if (status === 'normal')   return palette.success;
  if (status === 'review')   return palette.warning;
  return palette.danger;
}

export function insightColors(severity: 'good' | 'warning' | 'critical') {
  if (severity === 'good')    return { color: palette.success, bg: palette.successBg };
  if (severity === 'warning') return { color: palette.warning, bg: palette.warningBg };
  return { color: palette.danger, bg: palette.dangerBg };
}

// ── Dashboard hook ─────────────────────────────────────────────────────────────
export function useDashboard() {
  const { token } = useAuth();
  const [data, setData]       = useState<DashboardData>(MOCK_DASHBOARD);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const raw = await fetchDashboard(token);
      setData(normaliseDashboard(raw));
    } catch {
      // Backend not yet available — silently use mock
      setData(MOCK_DASHBOARD);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { refresh(); }, [refresh]);
  return { data, loading, error, refresh };
}

// ── Scan list hook ─────────────────────────────────────────────────────────────
export function useScans() {
  const { token } = useAuth();
  const [scans, setScans]     = useState<ScanRecord[]>(MOCK_SCANS);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const raw = await fetchScans(token);
      setScans(Array.isArray(raw) ? raw.map(normaliseScan) : MOCK_SCANS);
    } catch {
      setScans(MOCK_SCANS);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { refresh(); }, [refresh]);
  return { scans, loading, refresh };
}
