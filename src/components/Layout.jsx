import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Shield, TrendingUp, Activity, Plus, Bell } from 'lucide-react';

export default function Layout() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if ('Notification' in window) {
      setNotificationsEnabled(Notification.permission === 'granted');
    }
  }, []);

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert('Your browser does not support notifications');
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        setNotificationsEnabled(true);
        alert('✅ Notifications enabled!');
      } else {
        alert('❌ Notifications blocked.');
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #2c3e50 100%)',
      padding: '60px 40px'
    }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div style={{
          background: 'white',
          borderRadius: '30px',
          padding: '60px',
          marginBottom: '40px',
          boxShadow: '0 25px 50px rgba(0,0,0,0.3)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
              <div style={{
                background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                padding: '25px',
                borderRadius: '20px',
                boxShadow: '0 10px 30px rgba(52, 152, 219, 0.4)'
              }}>
                <Shield size={60} color="white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 style={{
                  fontSize: '72px',
                  fontWeight: '900',
                  margin: 0,
                  background: 'linear-gradient(135deg, #3498db 0%, #2c3e50 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: '1.2'
                }}>
                  Risk & Audit System
                </h1>
                <p style={{ fontSize: '24px', color: '#7f8c8d', margin: '15px 0 0 0', fontWeight: '600' }}>
                  Comprehensive Action Management
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              {!notificationsEnabled ? (
                <button
                  onClick={requestNotificationPermission}
                  style={{
                    background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                    color: 'white',
                    padding: '25px 45px',
                    borderRadius: '20px',
                    border: 'none',
                    fontSize: '24px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    boxShadow: '0 15px 35px rgba(52, 152, 219, 0.4)',
                    transition: 'transform 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <Bell size={32} strokeWidth={3} />
                  Enable Alerts
                </button>
              ) : (
                <button
                  onClick={() => {
                    if (window.confirm('Disable alerts?')) setNotificationsEnabled(false);
                  }}
                  style={{
                    background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                    color: 'white',
                    padding: '25px 45px',
                    borderRadius: '20px',
                    border: 'none',
                    fontSize: '24px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    boxShadow: '0 15px 35px rgba(52, 152, 219, 0.4)',
                    transition: 'transform 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <Bell size={32} strokeWidth={3} />
                  Alerts Active ✓
                </button>
              )}
              <Link to="/add-action" style={{ textDecoration: 'none' }}>
                <button style={{
                  background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                  color: 'white',
                  padding: '25px 45px',
                  borderRadius: '20px',
                  border: 'none',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px',
                  boxShadow: '0 15px 35px rgba(52, 152, 219, 0.4)',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <Plus size={32} strokeWidth={3} />
                  Add New Action
                </button>
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', gap: '15px' }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <button style={{
                background: isActive('/') ? 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)' : '#ecf0f1',
                color: isActive('/') ? 'white' : '#2c3e50',
                padding: '15px 35px',
                borderRadius: '15px',
                border: 'none',
                fontSize: '20px',
                fontWeight: 'bold',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.2s'
              }}>
                <TrendingUp size={24} />
                Dashboard
              </button>
            </Link>
            <Link to="/actions" style={{ textDecoration: 'none' }}>
              <button style={{
                background: isActive('/actions') ? 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)' : '#ecf0f1',
                color: isActive('/actions') ? 'white' : '#2c3e50',
                padding: '15px 35px',
                borderRadius: '15px',
                border: 'none',
                fontSize: '20px',
                fontWeight: 'bold',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.2s'
              }}>
                <Activity size={24} />
                All Actions
              </button>
            </Link>
          </div>
        </div>

        {/* Page Content */}
        <Outlet />
      </div>
    </div>
  );
}