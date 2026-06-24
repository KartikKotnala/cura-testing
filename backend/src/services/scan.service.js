import { Scan } from '../models/Scan.js';
import { AppError } from '../utils/AppError.js';
import { HttpStatus } from '../constants/httpStatus.js';
import { keysToCamel } from '../utils/normalize.js';

export async function listScansForUser(userId, { category, limit = 20, skip = 0 } = {}) {
  const filter = { userId };
  if (category && category !== 'all') {
    filter.category = category;
  }

  const [items, total] = await Promise.all([
    Scan.find(filter).sort({ scannedAt: -1 }).skip(skip).limit(limit),
    Scan.countDocuments(filter),
  ]);

  return keysToCamel({
    items: items.map((s) => s.toPublicJSON()),
    total,
    limit,
    skip,
  });
}

export async function getScanForUser(userId, scanId) {
  const scan = await Scan.findOne({ _id: scanId, userId });
  if (!scan) {
    throw new AppError('Scan not found', HttpStatus.NOT_FOUND);
  }
  return keysToCamel(scan.toPublicJSON());
}

export async function createScanForUser(userId, payload) {
  const scan = await Scan.create({
    userId,
    type: payload.type,
    category: payload.category ?? 'other',
    status: payload.status ?? 'pending',
    confidence: payload.confidence,
    resultSummary: payload.resultSummary,
    scannedAt: payload.scannedAt ?? new Date(),
  });

  return keysToCamel(scan.toPublicJSON());
}
