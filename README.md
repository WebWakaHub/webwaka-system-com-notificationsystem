# webwaka-system-com-notificationsystem

**Layer:** System (Complete Standalone Application)
**Domain:** Communications
**Purpose:** Complete notification system with API endpoints, webhooks, and multi-channel orchestration

## Overview

This is the System layer for the WebWaka notifications system. It is a complete, standalone application that orchestrates multi-channel notifications across SMS, Email, and Push. It builds upon all lower layers (Organ → Tissue → Cell → Organelle) to provide a production-ready notifications platform with REST API endpoints and comprehensive business logic.

## Architecture

### API Endpoints

#### Notifications
- `POST /api/v1/notifications/send` - Send a notification
- `GET /api/v1/notifications/:id` - Get notification status
- `GET /api/v1/notifications` - List notifications (paginated)

#### Templates
- `POST /api/v1/templates` - Create notification template
- `GET /api/v1/templates/:id` - Get template details
- `PUT /api/v1/templates/:id` - Update template
- `GET /api/v1/templates` - List templates (paginated)

#### Preferences
- `GET /api/v1/preferences/:userId` - Get user notification preferences
- `PUT /api/v1/preferences/:userId` - Update user preferences
- `POST /api/v1/preferences/:userId/channels` - Configure channels

#### Webhooks
- `POST /api/v1/webhooks/events` - Receive platform events

### Core Components

1. **NotificationService**
   - Orchestrates multi-channel dispatch
   - Manages notification lifecycle
   - Handles retries and fallbacks

2. **TemplateService**
   - Manages notification templates
   - Handles template versioning
   - Renders templates with variables

3. **PreferenceService**
   - Manages user notification preferences
   - Determines enabled channels
   - Handles opt-in/opt-out

4. **APIServer**
   - Express.js REST API
   - Request validation and error handling
   - Authentication and authorization

## Installation

```bash
npm install
npm run build
npm start
```

## Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/webwaka_notifications

# Providers
TERMII_API_KEY=...
AFRICAS_TALKING_API_KEY=...
AWS_SES_REGION=us-east-1

# API
PORT=3001
NODE_ENV=production

# EventBridge
EVENTBRIDGE_ENDPOINT=http://eventbridge:8000

# Logging
LOG_LEVEL=info
```

## API Usage

### Send Notification

```bash
curl -X POST http://localhost:3001/api/v1/notifications/send \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "userId": "user_123",
    "type": "security_alert",
    "templateId": "login_alert",
    "variables": { "ip": "192.168.1.1" }
  }'
```

### Get Notification Status

```bash
curl -X GET http://localhost:3001/api/v1/notifications/notif_123 \
  -H "Authorization: Bearer <token>"
```

## Testing

```bash
npm test
npm run test:coverage
```

## Deployment

### Docker

```bash
docker build -t webwakahub/system-com-notificationsystem:latest .
docker run -p 3001:3000 webwakahub/system-com-notificationsystem:latest
```

## Governance Compliance

- ✓ Doctrine 1: Build Once, Use Infinitely (complete notifications system)
- ✓ Doctrine 4: Offline First (inherits offline capabilities)
- ✓ Doctrine 5: Nigeria First (Termii primary routing)
- ✓ Doctrine 6: Africa First (Africa's Talking fallback)
- ✓ Biological Dependency Law: Composes all lower layers
- ✓ PCAM-01 Compliance: Complete system composition

## Dependencies

- `@webwaka/organ-com-notification` (Strict biological dependency)
- `@webwaka/tissue-com-template` (Peer dependency)
- `@webwaka/cell-com-dispatcher` (Peer dependency)
- `@webwaka/organelle-com-channel` (Peer dependency)
- Express.js 4.18+
- TypeScript 5.3+
- PostgreSQL 14+

## Maintainers

- webwakaagent7 (Communications Architect)

## License

MIT
