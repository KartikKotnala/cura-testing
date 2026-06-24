import { HealthMetric, AiInsight, Scan } from '../models/index.js';

/**
 * Seeds starter dashboard documents for new users (idempotent).
 * Called after registration — not full business logic, just profile scaffolding.
 */
export async function bootstrapUserData(userId) {
  const existing = await Scan.exists({ userId });
  if (existing) return;

  await Scan.insertMany([
    {
      userId,
      type: 'Welcome Scan',
      category: 'other',
      status: 'normal',
      confidence: 100,
      resultSummary: 'Account created successfully.',
      scannedAt: new Date(),
    },
  ]);

  await HealthMetric.insertMany([
    {
      userId,
      label: 'Heart Rate',
      value: '72',
      unit: 'bpm',
      trend: '+0%',
      trendUp: true,
    },
    {
      userId,
      label: 'Activity',
      value: '0',
      unit: 'steps',
      trend: '+0%',
      trendUp: true,
    },
  ]);

  await AiInsight.create({
    userId,
    severity: 'info',
    message: 'Welcome to CURA. Complete your first AI scan to unlock personalized insights.',
  });
}
