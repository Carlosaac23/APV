import { MongoClient } from 'mongodb';

import { env } from '../config/env.js';

const client = new MongoClient(env.MONGO_URI);
export const db = client.db();

let connectionPromise: Promise<MongoClient> | null = null;
export async function connectDB() {
  if (!connectionPromise) {
    connectionPromise = client
      .connect()
      .then(c => {
        console.log('Connected to MongoDB');
        return c;
      })
      .catch(error => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
}
