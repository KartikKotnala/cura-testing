import { apiFetch } from '../utils/apiClient';
import { API_ROUTES } from '../constants/api';

export interface HealthMetric {
  label: string;
  value: string;
  unit: string;
  trend: string;
  trendUp: boolean;
}

export interface ScanRecord {
  id: string;
  type: string;
  date: string;
  status: 'normal' | 'review' | 'critical';
  confidence?: number;
}

export interface AiInsight {
  id: string;
  icon: string;
  severity: 'good' | 'warning' | 'critical';
  text: string;
}

export interface DashboardData {
  healthScore: number;
  healthScoreHint: string;
  metrics: HealthMetric[];
  recentScans: ScanRecord[];
  insights: AiInsight[];
}

export async function fetchDashboard(token: string): Promise<DashboardData> {
  return apiFetch<DashboardData>(API_ROUTES.dashboard, { token });
}

export async function fetchScans(token: string): Promise<ScanRecord[]> {
  return apiFetch<ScanRecord[]>(API_ROUTES.scans, { token });
}

export async function createScan(
  token: string,
  payload: { type: string; imageBase64?: string }
): Promise<ScanRecord> {
  return apiFetch<ScanRecord>(API_ROUTES.scans, {
    method: 'POST',
    token,
    body: JSON.stringify(payload),
  });
}
