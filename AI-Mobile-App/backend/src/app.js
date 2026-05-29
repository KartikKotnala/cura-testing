import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import { requestId } from './middleware/requestId.js';
import { requestLogger } from './middleware/requestLogger.js';
import { globalRateLimiter } from './middleware/rateLimit.js';
import { notFoundHandler } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import { registerRoutes } from './routes/index.js';

/**
 * Express application factory — no listen, no DB.
 * Enables testing and clear separation from server bootstrap.
 */
export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(requestId);
  app.use(requestLogger);
  app.use(globalRateLimiter);

  app.use(
    cors({
      origin: config.cors.origin === '*' ? true : config.cors.origin,
      credentials: true,
    })
  );

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));

  registerRoutes(app);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
