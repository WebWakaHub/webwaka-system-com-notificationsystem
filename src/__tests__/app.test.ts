/**
 * Unit tests for Notification System
 */

import request from 'supertest';
import { createApp } from '../app';

describe('Notification System API', () => {
  const app = createApp();

  describe('Health Check', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('Notifications API', () => {
    it('should send a notification', async () => {
      const response = await request(app)
        .post('/api/v1/notifications/send')
        .send({
          userId: 'user_123',
          type: 'security_alert',
          templateId: 'login_alert',
          variables: { ip: '192.168.1.1' }
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('status', 'pending');
    });

    it('should validate required fields', async () => {
      const response = await request(app)
        .post('/api/v1/notifications/send')
        .send({
          userId: 'user_123'
          // Missing type and templateId
        })
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Validation Error');
    });

    it('should get notification status', async () => {
      const response = await request(app)
        .get('/api/v1/notifications/notif_123')
        .expect(200);

      expect(response.body).toHaveProperty('id', 'notif_123');
      expect(response.body).toHaveProperty('status', 'sent');
    });

    it('should list notifications', async () => {
      const response = await request(app)
        .get('/api/v1/notifications')
        .expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('Templates API', () => {
    it('should create a template', async () => {
      const response = await request(app)
        .post('/api/v1/templates')
        .send({
          name: 'Login Alert',
          type: 'security_alert',
          channels: {
            email: { subject: 'New login', body: 'Login from {{ip}}' }
          }
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('status', 'active');
    });

    it('should get template details', async () => {
      const response = await request(app)
        .get('/api/v1/templates/tmpl_123')
        .expect(200);

      expect(response.body).toHaveProperty('id', 'tmpl_123');
      expect(response.body).toHaveProperty('channels');
    });

    it('should list templates', async () => {
      const response = await request(app)
        .get('/api/v1/templates')
        .expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('pagination');
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('Preferences API', () => {
    it('should get user preferences', async () => {
      const response = await request(app)
        .get('/api/v1/preferences/user_123')
        .expect(200);

      expect(response.body).toHaveProperty('userId', 'user_123');
      expect(response.body).toHaveProperty('channels');
    });

    it('should update user preferences', async () => {
      const response = await request(app)
        .put('/api/v1/preferences/user_123')
        .send({
          channels: {
            email: { enabled: true, types: ['security'] }
          }
        })
        .expect(200);

      expect(response.body).toHaveProperty('userId', 'user_123');
    });
  });

  describe('404 Handler', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(app)
        .get('/api/v1/unknown')
        .expect(404);

      expect(response.body).toHaveProperty('error', 'Not Found');
    });
  });
});
