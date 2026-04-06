import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FaFileAlt,
    FaFilePdf,
    FaFileExcel,
    FaFileWord,
    FaFileImage,
    FaFile,
    FaEye,
    FaDownload,
    FaFileInvoice,
    FaChartBar,
    FaChartLine,
    FaLeaf,
    FaTemperatureHigh,
    FaFileContract,
    FaFileMedical,
    FaFilePrescription,
    FaFileSignature,
    FaFileUpload,
    FaFileExport,
    FaFileImport,
    FaFileInvoiceDollar,
    FaFileMedicalAlt,
    FaChevronUp,
    FaChevronDown,
    FaFacebook,
    FaTwitter,
    FaLinkedin,
    FaInstagram,
    FaSync
} from 'react-icons/fa';
import { BsDropletHalf, BsGraphUp, BsGraphDown } from 'react-icons/bs';

interface Report {
    id: number;
    title: string;
    type: 'summary' | 'analysis' | 'detailed' | 'financial' | 'weather';
    date: string;
    size: string;
    fileType: 'pdf' | 'xlsx' | 'docx' | 'jpg' | 'png';
}

interface ReportsSectionProps {
    reports?: Report[];
}

const ReportsSection: React.FC<ReportsSectionProps> = ({ reports: initialReports = [] }) => {
    const [activeTab, setActiveTab] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const [reports] = useState<Report[]>([
        {
            id: 1,
            title: 'Monthly Crop Yield Report',
            type: 'summary',
            date: '2025-07-01',
            size: '2.4 MB',
            fileType: 'pdf'
        },
        {
            id: 2,
            title: 'Soil Analysis - North Field',
            type: 'analysis',
            date: '2025-06-28',
            size: '1.8 MB',
            fileType: 'pdf'
        },
        {
            id: 3,
            title: 'Annual Financial Report',
            type: 'financial',
            date: '2025-06-15',
            size: '4.2 MB',
            fileType: 'xlsx'
        },
        {
            id: 4,
            title: 'Weekly Weather Report',
            type: 'weather',
            date: '2025-07-02',
            size: '0.8 MB',
            fileType: 'jpg'
        },
        {
            id: 5,
            title: 'Pest Control Analysis',
            type: 'analysis',
            date: '2025-06-20',
            size: '1.2 MB',
            fileType: 'pdf'
        }
    ]);

    const filteredReports = reports.filter(report => {
        const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesTab = activeTab === 'all' || report.type === activeTab;
        return matchesSearch && matchesTab;
    });

    const getTypeBadge = (type: string) => {
        const typeConfig = {
            summary: {
                label: 'Summary',
                className: 'bg-blue-50 text-blue-800',
                icon: <FaFileAlt className="w-3 h-3" />
            },
            analysis: {
                label: 'Analysis',
                className: 'bg-green-50 text-green-800',
                icon: <FaChartBar className="w-3 h-3" />
            },
            detailed: {
                label: 'Detailed',
                className: 'bg-purple-50 text-purple-800',
                icon: <FaFileContract className="w-3 h-3" />
            },
            financial: {
                label: 'Financial',
                className: 'bg-amber-50 text-amber-800',
                icon: <FaFileInvoiceDollar className="w-3 h-3" />
            },
            weather: {
                label: 'Weather',
                className: 'bg-cyan-50 text-cyan-800',
                icon: <FaFileMedicalAlt className="w-3 h-3" />
            }
        }[type] || {
            label: type,
            className: 'bg-gray-100 text-gray-800',
            icon: <FaFile className="w-3 h-3" />
        };

        return (
            <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${typeConfig.className}`}
            >
                {typeConfig.icon}
                {typeConfig.label}
            </span>
        );
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
                <div className="sm:flex sm:items-center sm:justify-between">
                    <div className="mb-4 sm:mb-0">
                        <h2 className="text-lg font-semibold text-gray-900">Reports</h2>
                        <p className="text-sm text-gray-500 mt-1">
                            {filteredReports.length} {filteredReports.length === 1 ? 'report' : 'reports'} found
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search reports..."
                                className="block w-full px-3 py-2 text-sm border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="inline-flex rounded-md shadow-sm" role="group">
                            {[
                                { id: 'all', label: 'All' },
                                { id: 'summary', label: 'Summary' },
                                { id: 'analysis', label: 'Analysis' },
                                { id: 'financial', label: 'Financial' },
                                { id: 'weather', label: 'Weather' }
                            ].map((tab, index, array) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-3 py-2 text-xs font-medium ${activeTab === tab.id
                                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                                            : 'text-gray-700 hover:bg-gray-50 border-gray-200'
                                        } border ${index === 0 ? 'rounded-l-md' :
                                            index === array.length - 1 ? 'rounded-r-md' :
                                                'border-l-0'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {filteredReports.length > 0 ? (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Name
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Type
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Modified
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Size
                                </th>
                                <th scope="col" className="relative px-6 py-3">
                                    <span className="sr-only">Actions</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredReports.map((report) => (
                                <tr
                                    key={report.id}
                                    className="hover:bg-gray-50 transition-colors"
                                >
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="flex-shrink-0">
                                                <FileTypeIcon type={report.fileType} />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {report.title}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    {report.fileType.toUpperCase()} • {report.size}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {getTypeBadge(report.type)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(report.date).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {report.size}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex items-center justify-end space-x-3">
                                            <button
                                                className="text-blue-600 hover:text-blue-900"
                                                title="Preview"
                                            >
                                                <FaEye className="h-4 w-4" />
                                            </button>
                                            <button
                                                className="text-gray-600 hover:text-gray-900"
                                                title="Download"
                                            >
                                                <FaDownload className="h-4 w-4" />
                                            </button>
                                            <button
                                                className="text-gray-400 hover:text-gray-600"
                                                title="More options"
                                            >
                                                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                                                </svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="text-center py-16">
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gray-100 mb-4">
                        <FaFile className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="mt-2 text-lg font-medium text-gray-900">No reports found</h3>
                    <p className="mt-1 text-sm text-gray-500 max-w-md mx-auto">
                        {searchQuery
                            ? `No reports match "${searchQuery}". Try a different search term.`
                            : `There are no ${activeTab === 'all' ? '' : activeTab + ' '}reports.`}
                    </p>
                    <div className="mt-6">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('all');
                                setSearchQuery('');
                            }}
                            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            <FaSync className="-ml-1 mr-2 h-4 w-4" />
                            {searchQuery ? 'Clear search' : 'View all reports'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const FileTypeIcon = ({ type }: { type: string }) => {
    const iconMap: Record<string, React.ReactNode> = {
        pdf: <FaFilePdf className="text-red-500" />,
        xlsx: <FaFileExcel className="text-green-600" />,
        docx: <FaFileWord className="text-blue-500" />,
        jpg: <FaFileImage className="text-yellow-500" />,
        png: <FaFileImage className="text-blue-400" />
    };

    return (
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100">
            {iconMap[type] || <FaFile className="text-gray-500" />}
        </div>
    );
};

const Home: React.FC = () => {
    const navigate = useNavigate();
    const [timeRange, setTimeRange] = useState('week');

    // Dashboard metrics
    const metrics = [
        {
            label: 'Total Yield',
            value: '1,245 kg',
            change: '+12.5%',
            trend: 'up',
            icon: <FaChartLine className="text-blue-500" />
        },
        {
            label: 'Crop Health',
            value: '92%',
            change: '+3.2%',
            trend: 'up',
            icon: <FaLeaf className="text-green-500" />
        },
        {
            label: 'Soil Moisture',
            value: '68%',
            change: '-2.1%',
            trend: 'down',
            icon: <BsDropletHalf className="text-cyan-500" />
        },
        {
            label: 'Avg. Temperature',
            value: '24°C',
            change: '+1.5°C',
            trend: 'up',
            icon: <FaTemperatureHigh className="text-amber-500" />
        }
    ];

    // Recent activities
    const activities = [
        { id: 1, type: 'irrigation', time: '10 min ago', status: 'completed', icon: '💧' },
        { id: 2, type: 'fertilization', time: '2 hours ago', status: 'in-progress', icon: '🌱' },
        { id: 3, type: 'harvest', time: '1 day ago', status: 'scheduled', icon: '✂️' },
        { id: 4, type: 'pest control', time: '2 days ago', status: 'completed', icon: '🐞' }
    ];

    // Chart data
    const chartData = {
        week: [65, 59, 80, 81, 56, 55, 40],
        month: [28, 48, 40, 19, 86, 27, 90, 40, 65, 59, 80, 81],
        year: [120, 190, 130, 150, 180, 150, 200, 190, 210, 200, 220, 240]
    };

    // Days of week for chart labels
    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    const features = [
        {
            icon: '📊',
            title: 'Real-time Analytics',
            description: 'Monitor your agricultural operations with up-to-the-minute data and insights.'
        },
        {
            icon: '🌱',
            title: 'Crop Monitoring',
            description: 'Track crop health, growth stages, and environmental conditions in one place.'
        },
        {
            icon: '📱',
            title: 'Mobile Friendly',
            description: 'Access your dashboard and reports from any device, anywhere, anytime.'
        },
        {
            icon: '📈',
            title: 'Performance Trends',
            description: 'Analyze historical data to identify patterns and optimize your yields.'
        },
        {
            icon: '🔔',
            title: 'Smart Alerts',
            description: 'Get notified about critical events and important updates in real-time.'
        },
        {
            icon: '🤝',
            title: 'Team Collaboration',
            description: 'Share insights and collaborate with your team members seamlessly.'
        }
    ];

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
            {/* Hero Section */}
            <section style={{ position: 'relative', backgroundColor: 'white', overflow: 'hidden' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem', paddingTop: '6rem', paddingBottom: '6rem' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem', color: '#111827' }}>
                            <span style={{ background: 'linear-gradient(90deg, #2563eb 0%, #3b82f6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                                Modern Agriculture Intelligence Platform
                            </span>
                        </h1>
                        <p style={{ fontSize: '1.25rem', color: '#4b5563', maxWidth: '64rem', margin: '0 auto', marginBottom: '2rem', lineHeight: 1.6 }}>
                            Transform your agricultural operations with our comprehensive farm management solution.
                            Monitor, analyze, and optimize your farm's performance in real-time.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
                            <button
                                onClick={() => navigate('/dashboard')}
                                className="btn btn-primary"
                                style={{ marginBottom: '1rem' }}
                            >
                                Get Started
                                <svg style={{ marginLeft: '0.5rem' }} width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </button>
                            <button
                                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                                className="btn btn-secondary"
                            >
                                Learn More
                                <svg style={{ marginLeft: '0.5rem' }} width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
                
                {/* Background decoration */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(219, 234, 254, 0.5) 0%, rgba(255, 255, 255, 0) 50%)',
                    pointerEvents: 'none',
                    zIndex: 0
                }} />
            </section>

            {/* Dashboard Preview Section */}
            <section style={{ backgroundColor: 'linear-gradient(to bottom, #f9fafb, white)', paddingTop: '4rem', paddingBottom: '4rem' }}>
                <div className="max-w-7xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Live Dashboard Preview</h2>
                        <p className="text-lg text-gray-600 max-w-2xl">
                            Get a glimpse of your farm's performance with our real-time dashboard
                        </p>
                    </div>
                    
                    <div style={{ backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', overflow: 'hidden' }}>
                        {/* Dashboard Header */}
                        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e5e7eb', backgroundColor: '#f9fafb' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
                                <h3 className="text-xl font-semibold text-gray-800">Farm Dashboard</h3>
                                <div style={{ display: 'inline-flex', borderRadius: '0.5rem', backgroundColor: 'white', padding: '0.25rem', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', border: '1px solid #e5e7eb' }}>
                                    {['week', 'month', 'year'].map((range) => (
                                        <button
                                            key={range}
                                            onClick={() => setTimeRange(range)}
                                            style={{
                                                padding: '0.5rem 1rem',
                                                fontSize: '0.875rem',
                                                fontWeight: 500,
                                                borderRadius: '0.375rem',
                                                border: 'none',
                                                cursor: 'pointer',
                                                transition: 'all 0.2s',
                                                backgroundColor: timeRange === range ? '#dbeafe' : 'transparent',
                                                color: timeRange === range ? '#1d4ed8' : '#4b5563'
                                            }}
                                        >
                                            {range.charAt(0).toUpperCase() + range.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Metrics Grid */}
                        <div className="p-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                                {metrics.map((metric, index) => (
                                    <div key={index} style={{ backgroundColor: '#f9fafb', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #f3f4f6' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                            <div style={{ padding: '0.5rem', borderRadius: '0.5rem', backgroundColor: '#eff6ff', color: '#2563eb' }}>
                                                {metric.icon}
                                            </div>
                                            <span style={{ fontSize: '0.875rem', fontWeight: 500, display: 'flex', alignItems: 'center', color: metric.trend === 'up' ? '#059669' : '#dc2626' }}>
                                                {metric.change}
                                                {metric.trend === 'up' ? (
                                                    <FaChevronUp style={{ marginLeft: '0.25rem' }} size={12} />
                                                ) : (
                                                    <FaChevronDown style={{ marginLeft: '0.25rem' }} size={12} />
                                                )}
                                            </span>
                                        </div>
                                        <h4 style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>{metric.label}</h4>
                                        <p style={{ fontSize: '1.5rem', fontWeight: 600, color: '#111827' }}>{metric.value}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Chart Section */}
                                <div className="lg:col-span-2">
                                    <div style={{ backgroundColor: '#f9fafb', padding: '1.5rem', borderRadius: '0.5rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                            <h4 className="text-lg font-semibold text-gray-800">
                                                {timeRange === 'week' ? 'Weekly' : timeRange === 'month' ? 'Monthly' : 'Yearly'} Performance
                                            </h4>
                                            <span className="text-sm text-gray-500">
                                                {timeRange === 'week' ? 'Last 7 Days' : timeRange === 'month' ? 'Last 30 Days' : 'Last 12 Months'}
                                            </span>
                                        </div>
                                        <div className="h-64">
                                            <div style={{ height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                                                {chartData[timeRange as keyof typeof chartData].map((value, index) => {
                                                    const maxValue = Math.max(...chartData[timeRange as keyof typeof chartData]);
                                                    const height = (value / maxValue) * 100;
                                                    return (
                                                        <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                                            <div
                                                                style={{
                                                                    width: '2rem',
                                                                    background: 'linear-gradient(to top, #2563eb, #60a5fa)',
                                                                    borderRadius: '0.5rem 0.5rem 0 0',
                                                                    height: `${height}%`,
                                                                    transition: 'opacity 0.2s'
                                                                }}
                                                                title={`${value}`}
                                                            />
                                                            <span style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.5rem' }}>
                                                                {timeRange === 'week'
                                                                    ? days[index]
                                                                    : timeRange === 'month'
                                                                        ? `${index + 1}`
                                                                        : ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][index]}
                                                            </span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Recent Activities */}
                                <div>
                                    <div style={{ backgroundColor: '#f9fafb', padding: '1.5rem', borderRadius: '0.5rem' }}>
                                        <h4 className="text-lg font-semibold text-gray-800 mb-6">Recent Activities</h4>
                                        <div className="space-y-3">
                                            {activities.map((activity) => (
                                                <div
                                                    key={activity.id}
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        padding: '0.75rem',
                                                        backgroundColor: 'white',
                                                        borderRadius: '0.5rem',
                                                        border: '1px solid #f3f4f6',
                                                        transition: 'box-shadow 0.2s'
                                                    }}
                                                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)'}
                                                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                                                >
                                                    <span style={{ fontSize: '1.25rem', marginRight: '0.75rem' }}>{activity.icon}</span>
                                                    <div style={{ flex: 1 }}>
                                                        <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#111827', textTransform: 'capitalize' }}>
                                                            {activity.type.replace('-', ' ')}
                                                        </p>
                                                        <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>{activity.time}</p>
                                                    </div>
                                                    <span style={{
                                                        padding: '0.25rem 0.5rem',
                                                        fontSize: '0.75rem',
                                                        fontWeight: 500,
                                                        borderRadius: '9999px',
                                                        backgroundColor: activity.status === 'completed'
                                                            ? '#d1fae5'
                                                            : activity.status === 'in-progress'
                                                                ? '#dbeafe'
                                                                : '#fef3c7',
                                                        color: activity.status === 'completed'
                                                            ? '#065f46'
                                                            : activity.status === 'in-progress'
                                                                ? '#1e3a8a'
                                                                : '#92400e'
                                                    }}>
                                                        {activity.status}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" style={{ paddingTop: '5rem', paddingBottom: '5rem', backgroundColor: '#f9fafb' }}>
                <div className="max-w-7xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            Powerful Features for Modern Farming
                        </h2>
                        <p className="text-lg text-gray-600 max-w-3xl">
                            Our platform provides everything you need to manage your agricultural operations efficiently and make data-driven decisions.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                style={{
                                    backgroundColor: 'white',
                                    padding: '2rem',
                                    borderRadius: '0.75rem',
                                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                                    transition: 'all 0.3s',
                                    border: '1px solid #f3f4f6'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
                                    e.currentTarget.style.transform = 'translateY(-0.25rem)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <div style={{
                                    width: '4rem',
                                    height: '4rem',
                                    backgroundColor: '#eff6ff',
                                    borderRadius: '0.75rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.5rem',
                                    marginBottom: '1.5rem'
                                }}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                    {feature.title}
                                </h3>
                                <p style={{ color: '#4b5563', lineHeight: 1.6 }}>
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-16">
                        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                            Ready to get started?
                        </h3>
                        <p className="text-lg text-gray-600 max-w-2xl mb-8">
                            Join thousands of farmers and agricultural businesses who trust our platform to manage their operations.
                        </p>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="btn btn-primary"
                        >
                            Start Your Free Trial
                            <svg style={{ marginLeft: '0.5rem' }} width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </section>

            {/* Reports Section */}
            <section style={{ paddingTop: '4rem', paddingBottom: '4rem', backgroundColor: 'white' }}>
                <div className="max-w-7xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Recent Reports</h2>
                        <p className="text-lg text-gray-600 max-w-2xl">
                            Access your latest agricultural reports and analytics
                        </p>
                    </div>
                    <ReportsSection />
                </div>
            </section>

            {/* Footer */}
            <footer style={{ backgroundColor: 'white', borderTop: '1px solid #e5e7eb' }}>
                <div className="max-w-7xl" style={{ padding: '3rem 1rem' }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                        {/* Company Info */}
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                                <div style={{ width: '2rem', height: '2rem', backgroundColor: '#2563eb', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '0.875rem' }}>
                                    CT
                                </div>
                                <span className="font-semibold text-lg text-gray-900">CropTrack</span>
                            </div>
                            <p style={{ color: '#4b5563', lineHeight: 1.6, marginBottom: '1.5rem', maxWidth: '18rem' }}>
                                Empowering farmers with data-driven insights for better agricultural outcomes.
                            </p>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: '#9ca3af', transition: 'color 0.2s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = '#2563eb'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                                >
                                    <FaFacebook size={20} />
                                </a>
                                <a
                                    href="https://linkedin.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: '#9ca3af', transition: 'color 0.2s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = '#2563eb'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                                >
                                    <FaLinkedin size={20} />
                                </a>
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: '#9ca3af', transition: 'color 0.2s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = '#2563eb'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                                >
                                    <FaInstagram size={20} />
                                </a>
                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: '#9ca3af', transition: 'color 0.2s' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = '#2563eb'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                                >
                                    <FaTwitter size={20} />
                                </a>
                            </div>
                        </div>

                        {/* Footer Links */}
                        {[
                            {
                                title: 'Product',
                                links: ['Features', 'Pricing', 'Case Studies', 'Updates']
                            },
                            {
                                title: 'Company',
                                links: ['About Us', 'Careers', 'Blog', 'Press']
                            },
                            {
                                title: 'Support',
                                links: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service']
                            }
                        ].map((column, index) => (
                            <div key={index}>
                                <h4 className="font-semibold text-gray-900 mb-4">
                                    {column.title}
                                </h4>
                                <ul className="space-y-3">
                                    {column.links.map((link, linkIndex) => (
                                        <li key={linkIndex}>
                                            <a
                                                href="#"
                                                style={{
                                                    color: '#4b5563',
                                                    textDecoration: 'none',
                                                    transition: 'color 0.2s'
                                                }}
                                                onMouseEnter={(e) => e.currentTarget.style.color = '#2563eb'}
                                                onMouseLeave={(e) => e.currentTarget.style.color = '#4b5563'}
                                            >
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '2rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', md: { flexDirection: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                                © 2023 CropTrack. All rights reserved.
                            </div>
                            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem' }}>
                                <a href="#" style={{ color: '#6b7280', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#374151'} onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}>Privacy Policy</a>
                                <a href="#" style={{ color: '#6b7280', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#374151'} onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}>Terms of Service</a>
                                <a href="#" style={{ color: '#6b7280', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = '#374151'} onMouseLeave={(e) => e.currentTarget.style.color = '#6b7280'}>Cookies</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
