import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const Navigation: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav style={{
      backgroundColor: 'white',
      borderBottom: '1px solid #e5e7eb',
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '4rem'
      }}>
        {/* Logo */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          textDecoration: 'none',
          color: '#1f2937',
          fontWeight: 600,
          fontSize: '1.25rem'
        }}>
          <span style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '2rem',
            height: '2rem',
            borderRadius: '0.5rem',
            backgroundColor: '#3b82f6',
            color: 'white',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}>
            CT
          </span>
          <span>CropTrack</span>
        </div>

        {/* Navigation Links */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          height: '100%',
          alignItems: 'center'
        }}>
          <NavLink 
            to="/" 
            style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              padding: '0 1rem',
              color: isActive('/') ? '#3b82f6' : '#4b5563',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: '0.9375rem',
              position: 'relative',
              transition: 'all 0.2s',
              ':hover': {
                color: '#1e40af'
              }
            }}
          >
            {isActive('/') && (
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '2px',
                backgroundColor: '#3b82f6'
              }} />
            )}
            <span>Home</span>
          </NavLink>
          
          <NavLink 
            to="/dashboard" 
            style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              padding: '0 1rem',
              color: isActive('/dashboard') ? '#3b82f6' : '#4b5563',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: '0.9375rem',
              position: 'relative',
              transition: 'all 0.2s',
              ':hover': {
                color: '#1e40af'
              }
            }}
          >
            {isActive('/dashboard') && (
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '2px',
                backgroundColor: '#3b82f6'
              }} />
            )}
            <span>Dashboard</span>
          </NavLink>
          
          <NavLink 
            to="/reports" 
            style={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              padding: '0 1rem',
              color: isActive('/reports') ? '#3b82f6' : '#4b5563',
              textDecoration: 'none',
              fontWeight: 500,
              fontSize: '0.9375rem',
              position: 'relative',
              transition: 'all 0.2s',
              ':hover': {
                color: '#1e40af'
              }
            }}
          >
            {isActive('/reports') && (
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '2px',
                backgroundColor: '#3b82f6'
              }} />
            )}
            <span>Reports</span>
          </NavLink>
        </div>

        {/* User Menu */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <button 
            onClick={() => {
              // In a real app, this would open notifications
              alert('Notifications clicked');
            }}
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#4b5563',
              cursor: 'pointer',
              padding: '0.5rem',
              borderRadius: '0.375rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
              position: 'relative',
              ':hover': {
                backgroundColor: '#f3f4f6',
                color: '#1f2937'
              }
            }}
          >
            <span>🔔</span>
            <span style={{
              position: 'absolute',
              top: '0.25rem',
              right: '0.25rem',
              width: '0.5rem',
              height: '0.5rem',
              backgroundColor: '#ef4444',
              borderRadius: '50%',
              border: '2px solid white'
            }} />
          </button>
          
          <div style={{
            position: 'relative',
            cursor: 'pointer'
          }}>
            <div style={{
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '50%',
              backgroundColor: '#e5e7eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#4b5563',
              fontWeight: 500,
              fontSize: '0.875rem',
              userSelect: 'none'
            }}>
              👤
            </div>
            
            {/* Dropdown Menu - Hidden by default, shown on hover */}
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '0.5rem',
              width: '12rem',
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              opacity: 0,
              visibility: 'hidden',
              transform: 'translateY(-0.5rem)',
              transition: 'all 0.2s',
              zIndex: 10,
              ':hover': {
                opacity: 1,
                visibility: 'visible',
                transform: 'translateY(0)'
              }
            }}>
              <div style={{
                padding: '0.75rem 1rem',
                borderBottom: '1px solid #e5e7eb'
              }}>
                <p style={{
                  margin: 0,
                  fontWeight: 500,
                  color: '#111827'
                }}>
                  John Doe
                </p>
                <p style={{
                  margin: '0.25rem 0 0 0',
                  fontSize: '0.875rem',
                  color: '#6b7280'
                }}>
                  admin@croptrack.com
                </p>
              </div>
              <div style={{ padding: '0.25rem' }}>
                <button 
                  onClick={() => {
                    // In a real app, this would navigate to profile
                    alert('View profile');
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.375rem',
                    border: 'none',
                    backgroundColor: 'transparent',
                    color: '#4b5563',
                    fontSize: '0.9375rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s',
                    ':hover': {
                      backgroundColor: '#f3f4f6',
                      color: '#1f2937'
                    }
                  }}
                >
                  <span>👤</span>
                  <span>Profile</span>
                </button>
                <button 
                  onClick={() => {
                    // In a real app, this would log the user out
                    alert('Logging out...');
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.375rem',
                    border: 'none',
                    backgroundColor: 'transparent',
                    color: '#ef4444',
                    fontSize: '0.9375rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s',
                    ':hover': {
                      backgroundColor: '#fee2e2'
                    }
                  }}
                >
                  <span>🚪</span>
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          </div>
          
          {/* Show the dropdown when the avatar is hovered */}
          <style>{
            `
              .user-avatar:hover + .user-dropdown,
              .user-dropdown:hover {
                opacity: 1 !important;
                visibility: visible !important;
                transform: translateY(0) !important;
              }
            `}
          </style>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
