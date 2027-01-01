import mongoose from 'mongoose';
import { logger } from './logger.js';

export async function connectDB(uri) {
  await mongoose.connect(uri);
  logger.info('MongoDB connected');
}