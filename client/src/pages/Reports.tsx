import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { Report } from '../services/api';
import './Reports.css';

const Reports: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [reportType, setReportType] = useState('Summary');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const data = await api.getReports();
        setReports(data);
      } catch (err) {
        setError('Failed to load reports. Please try again later.');
        console.error('Error fetching reports:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleGenerateReport = async () => {
    if (!selectedFile) {
      setError('Please select a file to upload');
      return;
    }

    try {
      setIsGenerating(true);
      setError(null);
      
      const newReport = await api.generateReport(selectedFile, reportType);
      setReports([newReport, ...reports]);
      setShowUploadModal(false);
      setSelectedFile(null);
      
    } catch (err) {
      setError('Failed to generate report. Please try again.');
      console.error('Error generating report:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async (report: Report) => {
    if (!report.url) return;
    
    try {
      const filename = `report_${report.id}.${report.file_type?.toLowerCase() || 'pdf'}`;
      await api.downloadReport(report.url, filename);
    } catch (err) {
      setError('Failed to download report. Please try again.');
      console.error('Error downloading report:', err);
    }
  };

  const filteredReports = filter === 'all' 
    ? reports 
    : reports.filter(report => report.type.toLowerCase() === filter.toLowerCase());

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '2rem' }}>
        <div>Loading reports...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <h1 style={{ margin: 0 }}>Reports</h1>
        <button 
          onClick={() => setShowUploadModal(true)}
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <span>+</span> Generate New Report
        </button>
      </div>

      {error && (
        <div style={{
          backgroundColor: '#fee2e2',
          color: '#b91c1c',
          padding: '1rem',
          borderRadius: '4px',
          marginBottom: '1.5rem'
        }}>
          {error}
        </div>
      )}

      {/* Filters */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '1.5rem',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => setFilter('all')}
          style={{
            backgroundColor: filter === 'all' ? '#007bff' : '#f3f4f6',
            color: filter === 'all' ? 'white' : '#374151',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '9999px',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: 500
          }}
        >
          All Reports
        </button>
        {['Summary', 'Analysis', 'Detailed'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type.toLowerCase())}
            style={{
              backgroundColor: filter === type.toLowerCase() ? '#007bff' : '#f3f4f6',
              color: filter === type.toLowerCase() ? 'white' : '#374151',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: 500
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Reports List */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        overflow: 'hidden'
      }}>
        {filteredReports.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ 
                backgroundColor: '#f9fafb',
                borderBottom: '1px solid #e5e7eb'
              }}>
                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 500 }}>Title</th>
                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 500 }}>Type</th>
                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 500 }}>Date</th>
                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 500 }}>Status</th>
                <th style={{ textAlign: 'right', padding: '0.75rem 1rem', color: '#6b7280', fontWeight: 500 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr 
                  key={report.id}
                  className="report-row"
                >
                  <td style={{ padding: '1rem', fontWeight: 500 }}>{report.title || `Report #${report.id}`}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      backgroundColor: '#e0f2fe',
                      color: '#0369a1'
                    }}>
                      {report.type}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', color: '#6b7280' }}>
                    {new Date(report.generated_at || report.date).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      backgroundColor: report.status === 'Generated' 
                        ? '#dcfce7' 
                        : report.status === 'Processing'
                          ? '#fef3c7'
                          : '#fee2e2',
                      color: report.status === 'Generated' 
                        ? '#166534' 
                        : report.status === 'Processing'
                          ? '#92400e'
                          : '#991b1b'
                    }}>
                      {report.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', padding: '1rem' }}>
                    {report.status === 'Generated' && report.url && (
                      <button 
                        onClick={() => handleDownload(report)}
                        style={{
                          backgroundColor: 'transparent',
                          border: '1px solid #d1d5db',
                          color: '#374151',
                          padding: '0.375rem 0.75rem',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          ':hover': {
                            backgroundColor: '#f3f4f6'
                          }
                        }}
                      >
                        <span>Download</span>
                        <span>↓</span>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div style={{ 
            padding: '3rem 1rem', 
            textAlign: 'center',
            color: '#6b7280'
          }}>
            No reports found matching the selected filters.
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '1.5rem',
            width: '100%',
            maxWidth: '500px',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <h2 style={{ margin: 0 }}>Generate New Report</h2>
              <button 
                onClick={() => {
                  setShowUploadModal(false);
                  setSelectedFile(null);
                  setError(null);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  color: '#6b7280',
                  ':hover': {
                    color: '#1f2937'
                  }
                }}
              >
                &times;
              </button>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontWeight: 500,
                color: '#374151'
              }}>
                Select Report Type
              </label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  border: '1px solid #d1d5db',
                  backgroundColor: 'white',
                  marginBottom: '1rem'
                }}
              >
                <option value="Summary">Summary Report</option>
                <option value="Detailed">Detailed Report</option>
                <option value="Analysis">Analysis Report</option>
              </select>

              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontWeight: 500,
                color: '#374151'
              }}>
                Upload File
              </label>
              <div style={{
                border: '2px dashed #d1d5db',
                borderRadius: '4px',
                padding: '2rem',
                textAlign: 'center',
                cursor: 'pointer',
                backgroundColor: selectedFile ? '#f0fdf4' : '#f9fafb',
                transition: 'all 0.2s',
                marginBottom: '1rem'
              }}>
                <input
                  type="file"
                  id="file-upload"
                  onChange={handleFileChange}
                  accept=".xlsx,.xls,.csv,.json"
                  style={{ display: 'none' }}
                />
                <label 
                  htmlFor="file-upload"
                  style={{
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {selectedFile ? (
                    <>
                      <div>✅ {selectedFile.name}</div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        Click to change file
                      </div>
                    </>
                  ) : (
                    <>
                      <div>📁 Drag and drop your file here</div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        or click to browse (XLSX, XLS, CSV, JSON)
                      </div>
                    </>
                  )}
                </label>
              </div>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '0.75rem'
            }}>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setSelectedFile(null);
                  setError(null);
                }}
                disabled={isGenerating}
                style={{
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  ':disabled': {
                    opacity: 0.5,
                    cursor: 'not-allowed'
                  }
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleGenerateReport}
                disabled={!selectedFile || isGenerating}
                style={{
                  backgroundColor: isGenerating ? '#93c5fd' : '#3b82f6',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  cursor: selectedFile && !isGenerating ? 'pointer' : 'not-allowed',
                  opacity: selectedFile ? 1 : 0.5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                {isGenerating ? (
                  <>
                    <span>Generating...</span>
                    <div className="spinner" style={{
                      width: '1rem',
                      height: '1rem',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: '50%',
                      borderTopColor: 'white',
                      animation: 'spin 1s ease-in-out infinite',
                      '@keyframes spin': {
                        'to': { transform: 'rotate(360deg)' }
                      }
                    }} />
                  </>
                ) : (
                  'Generate Report'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
