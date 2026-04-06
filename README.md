# AgriLogistics SMS Delivery Tracking System

A comprehensive SMS-based delivery tracking system designed for agricultural logistics management. The application automatically processes SMS messages containing delivery information from farmers, parses the data, stores it in a database, and provides real-time analytics through an intuitive dashboard interface.

## Features

- **SMS Processing**: Automatic parsing of delivery notifications from SMS messages
- **Farmer Portal**: Individual farmer dashboard with personal delivery analytics
- **Admin Dashboard**: System-wide monitoring and management
- **Real-time Analytics**: Live delivery tracking and trend analysis
- **Mobile Responsive**: Optimized for both desktop and mobile devices
- **Webhook Integration**: External SMS service integration support
- **Report Generation**: CSV and JSON export capabilities

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **UI**: Tailwind CSS + shadcn/ui components
- **Charts**: Recharts for data visualization
- **Routing**: Wouter for client-side routing

## Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd agrilogistics
   ```
<!--  C:\Users\CropTrackDashboard\server> npm run dev -->
<!-- C:\Users\CropTrackDashboard> npm run client:dev -->
2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Add your DATABASE_URL and other configuration
   ```

4. **Run database migrations**
   ```bash
   npm run db:push
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## API Endpoints

### SMS Webhook
```
POST /api/sms/webhook
```
Process incoming SMS messages from external services.

### Dashboard APIs
- `GET /api/farmers` - Get all farmers
- `GET /api/deliveries` - Get all deliveries
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/analytics/locations` - Get location analytics
- `GET /api/analytics/trends` - Get delivery trends

## SMS Message Format

The system parses SMS messages in the following format:
```
Dear GEORGE LYDIA, GL delivered on 05/09/2025 13:48 at TIMBILIL: 4 Bags; 30.5Kg. Month Total to date 404.5Kg Thank you.
```

## Deployment

### Replit Deployment
1. Import this repository to Replit
2. Configure environment variables
3. Deploy using Replit's deployment feature
4. Set up custom alias (e.g., agrilogistics.replit.app)

### Other Platforms
- Compatible with Vercel, Netlify, Railway, and other Node.js hosting platforms
- Requires PostgreSQL database
- Set up webhook URL for SMS integration

## Environment Variables

```
DATABASE_URL=postgresql://username:password@host:port/database
PGHOST=localhost
PGPORT=5432
PGUSER=your_username
PGPASSWORD=your_password
PGDATABASE=your_database
```

## Project Structure

```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── lib/
├── server/           # Express backend
│   ├── index.ts
│   ├── routes.ts
│   └── storage.ts
├── shared/           # Shared types and schemas
└── docs/            # Documentation
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions, please open an issue in the GitHub repository.