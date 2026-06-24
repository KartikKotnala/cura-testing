import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiFetch } from '../utils/apiClient';
import { API_ROUTES } from '../constants/api';

export interface PatientSummary {
  id: string;
  name: string;
  email: string;
  lastScan?: string;
  status?: 'normal' | 'review' | 'critical';
  healthScore?: number;
}

export interface DoctorDashboardData {
  pendingReviews: number;
  patientsSeenToday: number;
  totalPatients: number;
  recentReviewQueue: {
    id: string;
    patientName: string;
    scanType: string;
    date: string;
    status: 'review' | 'critical';
    confidence: number;
  }[];
  patients: PatientSummary[];
}

const MOCK_DOCTOR: DoctorDashboardData = {
  pendingReviews: 4,
  patientsSeenToday: 12,
  totalPatients: 87,
  recentReviewQueue: [
    { id: 'r1', patientName: 'Priya Sharma', scanType: 'Chest X-Ray', date: 'Jun 22, 2026', status: 'review', confidence: 76 },
    { id: 'r2', patientName: 'Rahul Mehta', scanType: 'MRI Brain', date: 'Jun 22, 2026', status: 'critical', confidence: 91 },
    { id: 'r3', patientName: 'Ananya Singh', scanType: 'Skin Lesion', date: 'Jun 21, 2026', status: 'review', confidence: 83 },
    { id: 'r4', patientName: 'Vikram Patel', scanType: 'Eye Scan', date: 'Jun 21, 2026', status: 'review', confidence: 79 },
  ],
  patients: [
    { id: 'p1', name: 'Priya Sharma', email: 'priya@example.com', lastScan: 'Jun 22', status: 'review', healthScore: 72 },
    { id: 'p2', name: 'Rahul Mehta', email: 'rahul@example.com', lastScan: 'Jun 22', status: 'critical', healthScore: 55 },
    { id: 'p3', name: 'Ananya Singh', email: 'ananya@example.com', lastScan: 'Jun 21', status: 'normal', healthScore: 91 },
    { id: 'p4', name: 'Vikram Patel', email: 'vikram@example.com', lastScan: 'Jun 20', status: 'review', healthScore: 68 },
    { id: 'p5', name: 'Nisha Gupta', email: 'nisha@example.com', lastScan: 'Jun 19', status: 'normal', healthScore: 88 },
  ],
};

export function useDoctorDashboard() {
  const { token } = useAuth();
  const [data, setData] = useState<DoctorDashboardData>(MOCK_DOCTOR);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      // When backend has doctor-specific endpoint, swap this
      const result = await apiFetch<DoctorDashboardData>('/api/doctor/dashboard', { token });
      setData(result);
    } catch {
      // Fall back to mock — expected while building
      setData(MOCK_DOCTOR);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { refresh(); }, [refresh]);

  return { data, loading, refresh };
}
