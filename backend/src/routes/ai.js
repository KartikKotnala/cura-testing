import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { aiRateLimiter } from '../middleware/rateLimit.js';
import { validate } from '../middleware/validate.js';
import { inferenceSchema } from '../validators/aiSchemas.js';
import { inference } from '../controllers/aiController.js';

export const aiRouter = Router();

aiRouter.use(authMiddleware);
aiRouter.use(aiRateLimiter);
aiRouter.post('/inference', validate(inferenceSchema), inference);
