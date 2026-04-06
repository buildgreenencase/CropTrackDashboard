import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import multer from 'multer';

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// In-memory storage for demo purposes
let reports: any[] = [
  {
    id: 1,
    title: 'Monthly Crop Yield Report',
    type: 'summary',
    date: '2025-07-01',
    status: 'Generated',
    file_type: 'pdf',
    generated_at: '2025-07-01T10:00:00Z'
  },
  {
    id: 2,
    title: 'Soil Analysis - North Field',
    type: 'analysis',
    date: '2025-06-28',
    status: 'Generated',
    file_type: 'pdf',
    generated_at: '2025-06-28T14:30:00Z'
  },
  {
    id: 3,
    title: 'Annual Financial Report',
    type: 'financial',
    date: '2025-06-15',
    status: 'Generated',
    file_type: 'xlsx',
    generated_at: '2025-06-15T09:15:00Z'
  },
  {
    id: 4,
    title: 'Weekly Weather Report',
    type: 'weather',
    date: '2025-07-02',
    status: 'Generated',
    file_type: 'pdf',
    generated_at: '2025-07-02T16:45:00Z'
  },
  {
    id: 5,
    title: 'Pest Control Analysis',
    type: 'analysis',
    date: '2025-06-20',
    status: 'Generated',
    file_type: 'pdf',
    generated_at: '2025-06-20T11:20:00Z'
  }
];
let deliveries: any[] = [];

// File upload configuration
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

// Routes
app.get('/api/reports/list', (req: Request, res: Response): void => {
  res.json(reports);
});

app.get('/api/reports/:id/summary', (req: Request, res: Response): void => {
  const report = reports.find(r => r.id === parseInt(req.params.id));
  if (!report) {
    res.status(404).json({ error: 'Report not found' });
    return;
  }
  res.json(report);
});

app.post('/api/reports', upload.single('file'), (req: any, res: Response): void => {
  try {
    console.log('Request file:', req.file);
    console.log('Request body:', req.body);
    
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    const newReport = {
      id: reports.length + 1,
      title: `Report ${reports.length + 1}`,
      type: req.body?.report_type || 'Summary',
      date: new Date().toISOString().split('T')[0],
      status: 'Generated',
      file_type: path.extname(req.file.originalname).slice(1) || 'pdf',
      url: `/uploads/${req.file.originalname}`,
      generated_at: new Date().toISOString(),
    };

    reports.push(newReport);
    console.log('Report generated successfully:', newReport);
    res.status(201).json(newReport);
  } catch (error) {
    console.error('Error generating report:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Dashboard endpoints
app.get('/api/dashboard/stats', (req: Request, res: Response): void => {
  res.json({
    totalDeliveries: deliveries.length,
    activeVehicles: deliveries.filter(d => d.status === 'In Transit').length,
    onTimeRate: 0.95, // Example value
    avgDeliveryTime: '2h 30m', // Example value
  });
});

app.get('/api/dashboard/recent-activity', (req: Request, res: Response): void => {
  res.json(deliveries.slice(0, 5));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
