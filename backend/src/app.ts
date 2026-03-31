import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import { env } from './config/env';
import { authRouter } from './routes/auth';
import { linksRouter } from './routes/links';
import { weatherRouter } from './routes/weather';
import { errorHandler } from './middleware/errorHandler';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(express.json({ limit: '1mb' }));
  app.use(cookieParser());

  app.use(
    cors({
      origin: env.FRONTEND_URL,
      credentials: true
    })
  );

  // Swagger Documentation
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.get('/healthz', (_req, res) => res.json({ ok: true }));
  app.use('/api/auth', authRouter);
  app.use('/api/links', linksRouter);
  app.use('/api/weather', weatherRouter);

  app.use(errorHandler);

  return app;
}

