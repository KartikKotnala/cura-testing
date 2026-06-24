import { User, Scan, HealthMetric, AiInsight } from '../models/index.js';
import { keysToCamel } from '../utils/normalize.js';

const RECENT_SCAN_LIMIT = 5;
const INSIGHT_LIMIT = 10;
const METRIC_LIMIT = 6;

export async function getDashboardForUser(userId) {
  const [user, recentScans, healthMetrics, aiInsights, unreadCount] =
    await Promise.all([
      User.findById(userId).lean(),
      Scan.find({ userId })
        .sort({ scannedAt: -1 })
        .limit(RECENT_SCAN_LIMIT)
        .lean(),
      HealthMetric.find({ userId })
        .sort({ recordedAt: -1 })
        .limit(METRIC_LIMIT)
        .lean(),
      AiInsight.find({ userId })
        .sort({ createdAt: -1 })
        .limit(INSIGHT_LIMIT)
        .lean(),
      AiInsight.countDocuments({ userId, isRead: false }),
    ]);

  if (!user) return null;

  return keysToCamel({
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      health_score: user.healthScore,
      plan: user.plan,
    },
    health_score: user.healthScore,
    recent_scans: recentScans.map(serializeScan),
    health_metrics: healthMetrics.map(serializeMetric),
    ai_insights: aiInsights.map(serializeInsight),
    unread_insights_count: unreadCount,
  });
}

function serializeScan(doc) {
  return {
    id: doc._id.toString(),
    type: doc.type,
    category: doc.category,
    status: doc.status,
    confidence: doc.confidence,
    result_summary: doc.resultSummary,
    scanned_at: doc.scannedAt?.toISOString(),
  };
}

function serializeMetric(doc) {
  return {
    id: doc._id.toString(),
    label: doc.label,
    value: doc.value,
    unit: doc.unit,
    trend: doc.trend,
    trend_up: doc.trendUp,
    recorded_at: doc.recordedAt?.toISOString(),
  };
}

function serializeInsight(doc) {
  return {
    id: doc._id.toString(),
    severity: doc.severity,
    message: doc.message,
    is_read: doc.isRead,
    created_at: doc.createdAt?.toISOString(),
  };
}
