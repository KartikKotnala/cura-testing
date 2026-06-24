import 'dotenv/config';
import { createApp } from './app.js';
import { config } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { log } from './utils/logger.js';

export async function startServer() {
  await connectDatabase();

  const app = createApp();
  const server = app.listen(config.port, () => {
    log('info', 'Server started', {
      port: config.port,
      env: config.nodeEnv,
      mlService: config.useMlService,
    });
  });

  const shutdown = async (signal) => {
    log('info', 'Shutdown signal received', { signal });
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));

  return server;
}
