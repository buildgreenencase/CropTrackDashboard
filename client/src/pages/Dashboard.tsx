import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { Delivery, DashboardStats } from '../services/api';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentActivity, setRecentActivity] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState('today');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [statsData, activityData] = await Promise.all([
          api.getDashboardStats(),
          api.getRecentActivity()
        ]);
        
        setStats(statsData);
        setRecentActivity(activityData);
      } catch (err) {
        setError('Failed to load dashboard data. Please try again later.');
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [timeRange]);

  const handleViewAllReports = () => {
    navigate('/reports');
  };

  const handleViewAllActivity = () => {
    // In a real app, this would navigate to an activity/notifications page
    alert('View all activity');
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'in transit':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'loading':
        return 'bg-yellow-100 text-yellow-800';
      case 'delayed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '2rem' }}>
        <div>Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <h1 style={{ margin: 0 }}>Dashboard</h1>
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            backgroundColor: '#f3f4f6',
            padding: '0.25rem',
            borderRadius: '0.5rem'
          }}>
            {['today', 'week', 'month', 'year'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                style={{
                  padding: '0.375rem 0.75rem',
                  borderRadius: '0.375rem',
                  border: 'none',
                  background: timeRange === range ? 'white' : 'transparent',
                  color: timeRange === range ? '#1f2937' : '#6b7280',
                  fontWeight: timeRange === range ? 500 : 400,
                  cursor: 'pointer',
                  boxShadow: timeRange === range ? '0 1px 2px 0 rgba(0, 0, 0, 0.05)' : 'none',
                  textTransform: 'capitalize',
                  fontSize: '0.875rem',
                  transition: 'all 0.2s'
                }}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div style={{
            backgroundColor: '#fee2e2',
            color: '#b91c1c',
            padding: '1rem',
            borderRadius: '0.375rem',
            marginBottom: '1.5rem'
          }}>
            {error}
          </div>
        )}

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          {stats && Object.entries(stats).map(([key, value]) => (
            <div 
              key={key}
              style={{
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                padding: '1.5rem',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                borderLeft: '4px solid #3b82f6'
              }}
            >
              <p style={{
                margin: '0 0 0.5rem 0',
                color: '#6b7280',
                fontSize: '0.875rem',
                textTransform: 'capitalize'
              }}>
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </p>
              <p style={{
                margin: 0,
                fontSize: '1.5rem',
                fontWeight: 600,
                color: '#111827'
              }}>
                {typeof value === 'number' && key !== 'onTimeRate' 
                  ? value.toLocaleString() 
                  : key === 'onTimeRate' 
                    ? `${value}%` 
                    : value}
              </p>
              <div style={{
                marginTop: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                fontSize: '0.875rem',
                color: '#10b981'
              }}>
                <span style={{ marginRight: '0.25rem' }}>↑</span>
                <span>12% from last {timeRange}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '0.5rem',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          overflow: 'hidden'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 1.5rem',
            borderBottom: '1px solid #e5e7eb'
          }}>
            <h2 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 600 }}>Recent Activity</h2>
            <button 
              onClick={handleViewAllActivity}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#3b82f6',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              View all
              <span>→</span>
            </button>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              minWidth: '640px'
            }}>
              <thead>
                <tr style={{ backgroundColor: '#f9fafb' }}>
                  <th style={{
                    padding: '0.75rem 1.5rem',
                    textAlign: 'left',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: '#6b7280',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Vehicle</th>
                  <th style={{
                    padding: '0.75rem 1.5rem',
                    textAlign: 'left',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: '#6b7280',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Status</th>
                  <th style={{
                    padding: '0.75rem 1.5rem',
                    textAlign: 'left',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: '#6b7280',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Location</th>
                  <th style={{
                    padding: '0.75rem 1.5rem',
                    textAlign: 'left',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: '#6b7280',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Last Updated</th>
                  <th style={{
                    padding: '0.75rem 1.5rem',
                    textAlign: 'right',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: '#6b7280',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.map((activity) => (
                  <tr 
                    key={activity.id}
                    style={{
                      borderTop: '1px solid #e5e7eb',
                      ':hover': {
                        backgroundColor: '#f9fafb'
                      }
                    }}
                  >
                    <td style={{
                      padding: '1rem 1.5rem',
                      fontWeight: 500,
                      color: '#111827'
                    }}>
                      {activity.vehicle}
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        ...(activity.status === 'In Transit' && {
                          backgroundColor: '#dbeafe',
                          color: '#1e40af'
                        }),
                        ...(activity.status === 'Delivered' && {
                          backgroundColor: '#dcfce7',
                          color: '#166534'
                        }),
                        ...(activity.status === 'Loading' && {
                          backgroundColor: '#fef3c7',
                          color: '#92400e'
                        }),
                        ...(activity.status === 'Delayed' && {
                          backgroundColor: '#fee2e2',
                          color: '#991b1b'
                        })
                      }}>
                        {activity.status}
                      </span>
                    </td>
                    <td style={{ 
                      padding: '1rem 1.5rem',
                      color: '#4b5563'
                    }}>
                      {activity.location}
                      {activity.estimated_arrival && (
                        <div style={{
                          fontSize: '0.75rem',
                          color: '#6b7280',
                          marginTop: '0.25rem'
                        }}>
                          ETA: {activity.estimated_arrival}
                        </div>
                      )}
                    </td>
                    <td style={{ 
                      padding: '1rem 1.5rem',
                      color: '#6b7280',
                      whiteSpace: 'nowrap'
                    }}>
                      {activity.time}
                    </td>
                    <td style={{ 
                      padding: '1rem 1.5rem',
                      textAlign: 'right'
                    }}>
                      <button 
                        onClick={() => {
                          // In a real app, this would navigate to vehicle details
                          alert(`Viewing details for ${activity.vehicle}`);
                        }}
                        style={{
                          backgroundColor: 'transparent',
                          border: '1px solid #d1d5db',
                          color: '#374151',
                          padding: '0.375rem 0.75rem',
                          borderRadius: '0.375rem',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          cursor: 'pointer',
                          ':hover': {
                            backgroundColor: '#f3f4f6'
                          }
                        }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
