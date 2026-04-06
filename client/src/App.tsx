import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import './App.css';

// Lazy load pages for better performance
const Home = React.lazy(() => import('./pages/Home' /* @vite-ignore */));
const Dashboard = React.lazy(() => import('./pages/Dashboard' /* @vite-ignore */));
const Reports = React.lazy(() => import('./pages/Reports' /* @vite-ignore */));
const NotFound = React.lazy(() => import('./pages/NotFound' /* @vite-ignore */));

// Error Boundary component
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by error boundary:', error, errorInfo);
    // You can log the error to an error reporting service here
    // logErrorToService(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          textAlign: 'center',
          padding: '2rem'
        }}>
          <h2 style={{ color: 'var(--gray-900)', marginBottom: '1rem' }}>Something went wrong</h2>
          <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>
            We're sorry for the inconvenience. Please try refreshing the page or come back later.
          </p>
          <button 
            onClick={() => window.location.reload()}
            style={{
              backgroundColor: 'var(--primary)',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '1rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.2s',
              ':hover': {
                backgroundColor: 'var(--primary-dark)'
              }
            }}
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Loading component
const LoadingFallback = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: 'var(--gray-50)'
  }}>
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1rem'
    }}>
      <div style={{
        width: '50px',
        height: '50px',
        border: '5px solid var(--gray-200)',
        borderTopColor: 'var(--primary)',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }}></div>
      <p style={{ color: 'var(--gray-600)' }}>Loading...</p>
    </div>
  </div>
);

function App() {
  return (
    <div className="App">
      <Navigation />
      <main style={{
        flex: 1,
        backgroundColor: 'var(--gray-50)',
        minHeight: 'calc(100vh - 64px)'
      }}>
        <ErrorBoundary>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      
      {/* Global styles for animations */}
      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          
          .fade-enter {
            opacity: 0;
          }
          .fade-enter-active {
            opacity: 1;
            transition: opacity 200ms ease-in;
          }
          .fade-exit {
            opacity: 1;
          }
          .fade-exit-active {
            opacity: 0;
            transition: opacity 200ms ease-in;
          }
        `}
      </style>
    </div>
  );
}

export default App;
