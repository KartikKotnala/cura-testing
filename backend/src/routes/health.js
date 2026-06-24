import { Router } from 'express';
import { getDatabaseStatus, pingDatabase } from '../config/database.js';

export const healthRouter = Router();

healthRouter.get('/', async (_req, res) => {
  const db = getDatabaseStatus();
  let dbPing = false;

  if (db.connected) {
    try {
      dbPing = await pingDatabase();
    } catch {
      dbPing = false;
    }
  }

  const status = db.connected && dbPing ? 'ok' : 'degraded';
  const code = status === 'ok' ? 200 : 503;

  res.status(code).json({
    status,
    service: 'cura-backend',
    database: { ...db, ping: dbPing },
    timestamp: new Date().toISOString(),
  });
});
