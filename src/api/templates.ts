/**
 * Template API Routes
 */

import { Router, Request, Response } from 'express';

const router = Router();

/**
 * POST /api/v1/templates
 * Create notification template
 */
router.post('/', (req: Request, res: Response) => {
  const { name, type, channels } = req.body;

  // Validation
  if (!name || !type || !channels) {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Missing required fields: name, type, channels'
    });
  }

  // Mock implementation
  const template = {
    id: `tmpl_${Date.now()}`,
    name,
    type,
    channels,
    version: 1,
    status: 'active',
    createdAt: new Date().toISOString()
  };

  res.status(201).json(template);
});

/**
 * GET /api/v1/templates/:id
 * Get template details
 */
router.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;

  // Mock implementation
  const template = {
    id,
    name: 'Login Alert',
    type: 'security_alert',
    version: 1,
    channels: {
      email: {
        subject: 'New login detected',
        body: 'A new login was detected from {{ip}} at {{time}}'
      },
      sms: {
        body: 'New login from {{ip}}'
      }
    },
    status: 'active',
    createdAt: new Date().toISOString()
  };

  res.json(template);
});

/**
 * GET /api/v1/templates
 * List templates
 */
router.get('/', (req: Request, res: Response) => {
  const { page = 1, limit = 20, type } = req.query;

  // Mock implementation
  const templates = [
    {
      id: 'tmpl_1',
      name: 'Login Alert',
      type: 'security_alert',
      version: 1,
      status: 'active'
    },
    {
      id: 'tmpl_2',
      name: 'Payment Failed',
      type: 'billing_alert',
      version: 1,
      status: 'active'
    }
  ];

  res.json({
    data: templates,
    pagination: {
      page: parseInt(page as string),
      limit: parseInt(limit as string),
      total: 2
    }
  });
});

/**
 * PUT /api/v1/templates/:id
 * Update template
 */
router.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, channels } = req.body;

  // Mock implementation
  const template = {
    id,
    name: name || 'Login Alert',
    type: 'security_alert',
    version: 2,
    channels: channels || {},
    status: 'active',
    updatedAt: new Date().toISOString()
  };

  res.json(template);
});

export default router;
