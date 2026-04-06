const API_BASE_URL = 'http://localhost:8000/api';

export interface Report {
  id: number;
  title: string;
  type: string;
  date: string;
  status: 'Generated' | 'Processing' | 'Failed';
  url?: string;
  file_type?: string;
  generated_at?: string;
}

export interface Delivery {
  id: number;
  vehicle: string;
  status: 'In Transit' | 'Delivered' | 'Loading' | 'Delayed';
  location: string;
  time: string;
  estimated_arrival?: string;
  origin?: string;
  destination?: string;
}

export interface DashboardStats {
  totalDeliveries: number;
  activeVehicles: number;
  onTimeRate: number;
  avgDeliveryTime: string;
}

const api = {
  // Reports
  async getReports(): Promise<Report[]> {
    const response = await fetch(`${API_BASE_URL}/reports/list`);
    if (!response.ok) throw new Error('Failed to fetch reports');
    return response.json();
  },

  async getReportDetails(id: number): Promise<Report> {
    const response = await fetch(`${API_BASE_URL}/reports/${id}/summary`);
    if (!response.ok) throw new Error('Failed to fetch report details');
    return response.json();
  },

  async generateReport(file: File, reportType: string): Promise<Report> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('report_type', reportType);

    const response = await fetch(`${API_BASE_URL}/reports`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) throw new Error('Failed to generate report');
    return response.json();
  },

  // Dashboard
  async getDashboardStats(): Promise<DashboardStats> {
    // In a real app, this would be an actual API call
    return {
      totalDeliveries: 1234,
      activeVehicles: 24,
      onTimeRate: 94,
      avgDeliveryTime: '2.4h',
    };
  },

  async getRecentActivity(): Promise<Delivery[]> {
    // In a real app, this would be an actual API call
    return [
      { id: 1, vehicle: 'Truck #1234', status: 'In Transit', location: 'Nakuru', time: '5 min ago', estimated_arrival: '14:30' },
      { id: 2, vehicle: 'Van #5678', status: 'Delivered', location: 'Eldoret', time: '1 hour ago', estimated_arrival: '13:15' },
      { id: 3, vehicle: 'Truck #9012', status: 'Loading', location: 'Nairobi', time: '2 hours ago', estimated_arrival: '16:45' },
    ];
  },

  // File download
  async downloadReport(url: string, filename: string): Promise<void> {
    const response = await fetch(url);
    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(downloadUrl);
  },
};

export default api;
