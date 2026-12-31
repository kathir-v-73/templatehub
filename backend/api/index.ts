import type { IncomingMessage, ServerResponse } from 'node:http';
import { createApp } from '../src/app.js';

/**
 * Vercel serverless entry point. vercel.json rewrites every /api/* request here,
 * and the Express app handles routing.
 */
const app = createApp();

export default function handler(req: IncomingMessage, res: ServerResponse) {
  return app(req as never, res as never);
}
