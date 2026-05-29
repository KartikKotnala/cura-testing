import mongoose from 'mongoose';
import { config } from './env.js';
import { log } from '../utils/logger.js';

export async function connectDatabase() {
  mongoose.set('strictQuery', true);

  await mongoose.connect(config.mongodbUri);
  log('info', 'MongoDB connected', { uri: config.mongodbUri.replace(/\/\/.*@/, '//***@') });
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
  log('info', 'MongoDB disconnected');
}

mongoose.connection.on('error', (err) => {
  log('error', 'MongoDB connection error', { message: err.message });
});
