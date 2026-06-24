import { Router } from 'express';
import { healthRouter } from './health.js';
import { authRouter } from './auth.js';
import { aiRouter } from './ai.js';
import { userRouter } from './users.js';
import { dashboardRouter } from './dashboard.js';
import { scansRouter } from './scans.js';

const apiRouter = Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/dashboard', dashboardRouter);
apiRouter.use('/scans', scansRouter);
apiRouter.use('/ai', aiRouter);
apiRouter.use('/users', userRouter);

export function registerRoutes(app) {
  app.use('/health', healthRouter);
  app.use('/api', apiRouter);
}
