import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import { validateQuery } from '../middleware/validateQuery.js';
import { createScanSchema, listScansSchema } from '../validators/scanSchemas.js';
import {
  listScans,
  getScan,
  createScan,
} from '../controllers/scanController.js';

export const scansRouter = Router();

scansRouter.use(authMiddleware);
scansRouter.get('/', validateQuery(listScansSchema), listScans);
scansRouter.get('/:id', getScan);
scansRouter.post('/', validate(createScanSchema), createScan);
