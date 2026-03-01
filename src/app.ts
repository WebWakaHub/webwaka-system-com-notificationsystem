/**
 * WebWaka System: Communications Notification System
 * Main Express application setup
 */

import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { v4 as uuidv4 } from 'uuid';

// Import route handlers
import notificationRoutes from './api/notifications';
import templateRoutes from './api/templates';
import preferenceRoutes from './api/preferences';
import webhookRoutes from './api/webhooks';

// Import middleware
import { errorHandler, requestLogger } from './middleware';

/**
 * Create and configure Express application
 */
export function createApp(): Express {
  const app = express();

  // Middleware
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Request ID middleware
  app.use((req: Request, res: Response, next: NextFunction) => {
    req.id = req.headers['x-request-id'] as string || uuidv4();
    next();
  });

  // Request logging
  app.use(requestLogger);

  // Health check
  app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // API Routes
  app.use('/api/v1/notifications', notificationRoutes);
  app.use('/api/v1/templates', templateRoutes);
  app.use('/api/v1/preferences', preferenceRoutes);
  app.use('/api/v1/webhooks', webhookRoutes);

  // 404 handler
  app.use((req: Request, res: Response) => {
    res.status(404).json({
      error: 'Not Found',
      message: `Route ${req.method} ${req.path} not found`,
      requestId: req.id
    });
  });

  // Error handler (must be last)
  app.use(errorHandler);

  return app;
}

/**
 * Extend Express Request type
 */
declare global {
  namespace Express {
    interface Request {
      id?: string;
    }
  }
}
