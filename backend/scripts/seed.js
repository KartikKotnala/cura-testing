/**
 * Dev seed — populates demo dashboard data for an existing user.
 * Usage: node scripts/seed.js demo@cura.app
 */
import 'dotenv/config';
import { connectDatabase, disconnectDatabase } from '../src/config/database.js';
import { User, Scan, HealthMetric, AiInsight } from '../src/models/index.js';
import { hashPassword } from '../src/utils/password.js';

const DEMO_EMAIL = process.argv[2] ?? 'demo@cura.app';

async function seed() {
  await connectDatabase();

  let user = await User.findOne({ email: DEMO_EMAIL });

  if (!user) {
    const passwordHash = await hashPassword('demo1234');
    user = await User.create({
      name: 'Sarah Johnson',
      email: DEMO_EMAIL,
      passwordHash,
      role: 'patient',
      healthScore: 87,
      plan: 'pro',
    });
    console.log(`Created user: ${DEMO_EMAIL} / demo1234`);
  } else {
    await User.updateOne({ _id: user._id }, { healthScore: 87, plan: 'pro' });
    console.log(`Using existing user: ${DEMO_EMAIL}`);
  }

  await Scan.deleteMany({ userId: user._id });
  await HealthMetric.deleteMany({ userId: user._id });
  await AiInsight.deleteMany({ userId: user._id });

  await Scan.insertMany([
    {
      userId: user._id,
      type: 'Chest X-Ray',
      category: 'x-ray',
      status: 'normal',
      confidence: 94.2,
      resultSummary: 'No significant findings',
      scannedAt: new Date('2026-05-28'),
    },
    {
      userId: user._id,
      type: 'MRI Brain Scan',
      category: 'mri',
      status: 'review',
      confidence: 88.7,
      scannedAt: new Date('2026-05-20'),
    },
    {
      userId: user._id,
      type: 'Skin Lesion',
      category: 'skin',
      status: 'normal',
      confidence: 97.1,
      scannedAt: new Date('2026-05-14'),
    },
  ]);

  await HealthMetric.insertMany([
    {
      userId: user._id,
      label: 'Heart Rate',
      value: '72',
      unit: 'bpm',
      trend: '+2%',
      trendUp: false,
    },
    {
      userId: user._id,
      label: 'Activity',
      value: '8.4k',
      unit: 'steps',
      trend: '+12%',
      trendUp: true,
    },
  ]);

  await AiInsight.insertMany([
    {
      userId: user._id,
      severity: 'success',
      message: 'Your lung health metrics are within normal range.',
    },
    {
      userId: user._id,
      severity: 'warning',
      message:
        'Slight elevation in cortisol markers detected. Monitor stress levels.',
    },
  ]);

  console.log('Seed complete.');
  await disconnectDatabase();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
