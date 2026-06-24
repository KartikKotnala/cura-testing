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

  // 20 MB allows full-resolution base64 medical images from the mobile app.
  // The AI inference route is the only large payload — all others are small JSON.
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true, limit: '20mb' }));

  registerRoutes(app);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
