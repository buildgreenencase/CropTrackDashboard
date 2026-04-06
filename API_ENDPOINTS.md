# AgriLogistics API Endpoints

## Base URLs
- **Development**: `http://localhost:5000`
- **Production**: Use custom alias like `https://agrilogistics.replit.app`

## SMS Webhook Integration

### POST /api/sms/webhook
Process incoming SMS messages from external services.

**Production URL Example:**
```
https://agrilogistics.replit.app/api/sms/webhook
```

**Request Format (Twilio):**
```json
{
  "Body": "Dear GEORGE LYDIA, GL delivered on 05/09/2025 13:48 at TIMBILIL: 4 Bags; 30.5Kg. Month Total to date 404.5Kg Thank you."
}
```

**Request Format (Generic):**
```json
{
  "message": "Dear GEORGE LYDIA, GL delivered on 05/09/2025 13:48 at TIMBILIL: 4 Bags; 30.5Kg. Month Total to date 404.5Kg Thank you."
}
```

## Dashboard API Endpoints

### GET /api/farmers
Get all farmers

**Example:** `https://agrilogistics.replit.app/api/farmers`

### GET /api/deliveries
Get all deliveries

**Example:** `https://agrilogistics.replit.app/api/deliveries`

### GET /api/dashboard/stats
Get dashboard statistics

**Example:** `https://agrilogistics.replit.app/api/dashboard/stats`

### GET /api/analytics/locations
Get location analytics

**Example:** `https://agrilogistics.replit.app/api/analytics/locations`

### GET /api/analytics/trends
Get delivery trends

**Example:** `https://agrilogistics.replit.app/api/analytics/trends`

## Custom Alias Setup

Recommended aliases for different deployments:
- `agrilogistics.replit.app` - Primary production
- `farmtracking.replit.app` - Alternative branding
- `deliverytrack.replit.app` - Logistics focus
- `smslogistics.replit.app` - SMS integration focus

Replace `smugun2013` references with your chosen alias in:
- SMS webhook configurations
- API endpoint documentation
- Test scripts
- Production deployments