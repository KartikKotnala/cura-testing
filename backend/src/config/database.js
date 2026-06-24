import mongoose from 'mongoose';
import { config } from './env.js';
import { log } from '../utils/logger.js';

let isConnected = false;

export function getDatabaseStatus() {
  const state = mongoose.connection.readyState;
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  return {
    connected: state === 1,
    readyState: state,
    label: states[state] ?? 'unknown',
  };
}

export async function connectDatabase() {
  if (isConnected) return;

  mongoose.set('strictQuery', true);

  mongoose.connection.on('connected', () => {
    isConnected = true;
    log('info', 'MongoDB connected');
  });

  mongoose.connection.on('disconnected', () => {
    isConnected = false;
    log('warn', 'MongoDB disconnected');
  });

  mongoose.connection.on('error', (err) => {
    log('error', 'MongoDB connection error', { message: err.message });
  });

  await mongoose.connect(config.mongodbUri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  });

  const safeUri = config.mongodbUri.replace(/\/\/([^@]+)@/, '//***@');
  log('info', 'Database ready', { uri: safeUri, db: mongoose.connection.name });
}

export async function disconnectDatabase() {
  if (!isConnected) return;
  await mongoose.disconnect();
  isConnected = false;
  log('info', 'MongoDB disconnected gracefully');
}

export async function pingDatabase() {
  if (!isConnected) return false;
  await mongoose.connection.db.admin().ping();
  return true;
}
