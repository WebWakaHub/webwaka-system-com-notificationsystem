/**
 * Webhook API Routes
 */

import { Router, Request, Response } from 'express';

const router = Router();

/**
 * POST /api/v1/webhooks/events
 * Receive platform events
 */
router.post('/events', (req: Request, res: Response) => {
  const { event, data } = req.body;

  // Validation
  if (!event) {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Missing required field: event'
    });
  }

  console.log(`[Webhook] Event: ${event}`, data);

  // Handle different events
  switch (event) {
    case 'billing.payment_failed':
      // Send payment failure notification
      console.log(`Sending payment failure notification for ${data.customerId}`);
      break;
    case 'user.registered':
      // Send welcome notification
      console.log(`Sending welcome notification for ${data.userId}`);
      break;
    case 'security.suspicious_login':
      // Send security alert
      console.log(`Sending security alert for ${data.userId}`);
      break;
    default:
      console.log(`Unknown event: ${event}`);
  }

  res.json({ status: 'ok', eventId: `evt_${Date.now()}` });
});

export default router;
