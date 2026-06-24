import { z } from 'zod';

export const createScanSchema = z.object({
  type: z.string().min(1, 'type is required').max(120),
  category: z
    .enum(['x-ray', 'mri', 'skin', 'eye', 'other'])
    .optional()
    .default('other'),
  status: z
    .enum(['normal', 'review', 'pending', 'critical'])
    .optional()
    .default('pending'),
  confidence: z.number().min(0).max(100).optional(),
  resultSummary: z.string().max(2000).optional(),
  scannedAt: z.string().datetime().optional(),
});

export const listScansSchema = z.object({
  category: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(50).optional().default(20),
  skip: z.coerce.number().int().min(0).optional().default(0),
});
