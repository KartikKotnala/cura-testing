import { Router } from 'express';
import { healthRouter } from './health.js';
import { authRouter } from './auth.js';
import { aiRouter } from './ai.js';
import { userRouter } from './users.js';

const apiRouter = Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/ai', aiRouter);
apiRouter.use('/users', userRouter);

export function registerRoutes(app) {
  app.use('/health', healthRouter);
  app.use('/api', apiRouter);
}
