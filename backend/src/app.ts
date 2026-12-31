import express from 'express';
import cors from 'cors';
import { brandRouter } from './routes/brand.js';
import { healthRouter } from './routes/health.js';
import { inquiriesRouter } from './routes/inquiries.js';
import { errorHandler, notFound } from './middleware/errors.js';

/**
 * Builds the Express application. Routes are mounted under /api so the same
 * paths work locally (src/server.ts) and on Vercel (api/index.ts).
 */
export function createApp() {
  const app = express();

  const allowedOrigins = (process.env.CORS_ORIGIN ?? '*')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.disable('x-powered-by');
  app.use(
    cors({
      origin: allowedOrigins.includes('*') ? '*' : allowedOrigins,
      methods: ['GET', 'POST', 'OPTIONS'],
    }),
  );
  app.use(express.json({ limit: '32kb' }));

  app.use('/api/health', healthRouter);
  app.use('/api/brand', brandRouter);
  app.use('/api/inquiries', inquiriesRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
