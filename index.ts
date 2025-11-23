import type { IncomingMessage, ServerResponse } from 'http';
import serverless from 'serverless-http';
import app from '../src/app';
import connectDB from '../src/config/database';

let dbConnected = false;
const handler = serverless(app);

export default async function vercelHandler(req: IncomingMessage, res: ServerResponse) {
  if (!dbConnected) {
    try {
      await connectDB();
      dbConnected = true;
    } catch (err) {
      console.error('Database connection error:', err);
    }
  }
  return handler(req, res);
}