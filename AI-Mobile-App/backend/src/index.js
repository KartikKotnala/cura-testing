import { startServer } from './server.js';
import { log } from './utils/logger.js';

startServer().catch((err) => {
  log('error', 'Failed to start server', { message: err.message });
  process.exit(1);
});
