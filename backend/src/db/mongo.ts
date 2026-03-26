import mongoose from 'mongoose';
import { env } from '../config/env';

let isConnected = false;

export async function connectMongo() {
  if (isConnected) return;

  await mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10_000
  });

  isConnected = true;
  // eslint-disable-next-line no-console
  console.log('MongoDB connected');
}

