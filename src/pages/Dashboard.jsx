import React, { useState, useEffect } from 'react';
import { Shield, Clock, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const [actions, setActions] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('actions-data');
    if (saved) {
      setActions(JSON.parse(saved));
    }
  }, []);

  const totalActions = actions.length;
  const openActions = actions.filter(a => a.status === 'open').length;
  const closedActions = actions.filter(a => a.status === 'closed').length;
  
  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
  };

  const overdueActions = actions.filter(a => a.status === 'open' && getDaysUntilDue(a.dueDate) < 0).length;
  
  const criticalCount = actions.filter(a => a.priority === 'critical' && a.status === 'open').length;
  const highCount = actions.filter(a => a.priority === 'high' && a.status === 'open').length;
  const mediumCount = actions.filter(a => a.priority === 'medium' && a.status === 'open').length;
  const lowCount = actions.filter(a => a.priority === 'low' && a.status === 'open').length;

  const riskCount = actions.filter(a => a.type === 'risk').length;
  const auditCount = actions.filter(a => a.type === 'audit').length;

  return (
    <div>
      {/* Statistics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '25px', marginBottom: '40px' }}>
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '30px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          border: '3px solid #3498db'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ fontSize: '16px', color: '#7f8c8d', margin: '0 0 10px 0', fontWeight: '600' }}>Total Actions</p>
              <p style={{ fontSize: '42px', fontWeight: 'bold', margin: 0, color: '#2c3e50' }}>{totalActions}</p>
            </div>
            <Shield size={40} color="#3498db" />
          </div>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '30px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          border: '3px solid #f39c12'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ fontSize: '16px', color: '#7f8c8d', margin: '0 0 10px 0', fontWeight: '600' }}>Open</p>
              <p style={{ fontSize: '42px', fontWeight: 'bold', margin: 0, color: '#2c3e50' }}>{openActions}</p>
            </div>
            <Clock size={40} color="#f39c12" />
          </div>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '30px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          border: '3px solid #e74c3c'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ fontSize: '16px', color: '#7f8c8d', margin: '0 0 10px 0', fontWeight: '600' }}>Overdue</p>
              <p style={{ fontSize: '42px', fontWeight: 'bold', margin: 0, color: '#2c3e50' }}>{overdueActions}</p>
            </div>
            <AlertTriangle size={40} color="#e74c3c" />
          </div>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '30px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          border: '3px solid #27ae60'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <div>
              <p style={{ fontSize: '16px', color: '#7f8c8d', margin: '0 0 10px 0', fontWeight: '600' }}>Closed</p>
              <p style={{ fontSize: '42px', fontWeight: 'bold', margin: 0, color: '#2c3e50' }}>{closedActions}</p>
            </div>
            <CheckCircle size={40} color="#27ae60" />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        {/* Action Types */}
        <div style={{
          background: 'white',
          borderRadius: '25px',
          padding: '40px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
        }}>
          <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '30px', color: '#2c3e50' }}>
            Action Types
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50' }}>⚠️ Risk Actions</span>
                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2c3e50' }}>{riskCount}</span>
              </div>
              <div style={{ width: '100%', height: '20px', background: '#ecf0f1', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${totalActions > 0 ? (riskCount / totalActions) * 100 : 0}%`, 
                  height: '100%', 
                  background: 'linear-gradient(90deg, #e74c3c 0%, #c0392b 100%)',
                  transition: 'width 0.3s'
                }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50' }}>📋 Audit Actions</span>
                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2c3e50' }}>{auditCount}</span>
              </div>
              <div style={{ width: '100%', height: '20px', background: '#ecf0f1', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${totalActions > 0 ? (auditCount / totalActions) * 100 : 0}%`, 
                  height: '100%', 
                  background: 'linear-gradient(90deg, #3498db 0%, #2980b9 100%)',
                  transition: 'width 0.3s'
                }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Priority Distribution */}
        <div style={{
          background: 'white',
          borderRadius: '25px',
          padding: '40px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
        }}>
          <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '30px', color: '#2c3e50' }}>
            Priority Distribution
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50' }}>🔴 Critical</span>
                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2c3e50' }}>{criticalCount}</span>
              </div>
              <div style={{ width: '100%', height: '20px', background: '#ecf0f1', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${openActions > 0 ? (criticalCount / openActions) * 100 : 0}%`, 
                  height: '100%', 
                  background: 'linear-gradient(90deg, #e74c3c 0%, #c0392b 100%)',
                  transition: 'width 0.3s'
                }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50' }}>🟠 High</span>
                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2c3e50' }}>{highCount}</span>
              </div>
              <div style={{ width: '100%', height: '20px', background: '#ecf0f1', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${openActions > 0 ? (highCount / openActions) * 100 : 0}%`, 
                  height: '100%', 
                  background: 'linear-gradient(90deg, #ff5722 0%, #e64a19 100%)',
                  transition: 'width 0.3s'
                }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50' }}>🟡 Medium</span>
                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2c3e50' }}>{mediumCount}</span>
              </div>
              <div style={{ width: '100%', height: '20px', background: '#ecf0f1', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${openActions > 0 ? (mediumCount / openActions) * 100 : 0}%`, 
                  height: '100%', 
                  background: 'linear-gradient(90deg, #ff9800 0%, #f57c00 100%)',
                  transition: 'width 0.3s'
                }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e50' }}>🟢 Low</span>
                <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2c3e50' }}>{lowCount}</span>
              </div>
              <div style={{ width: '100%', height: '20px', background: '#ecf0f1', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ 
                  width: `${openActions > 0 ? (lowCount / openActions) * 100 : 0}%`, 
                  height: '100%', 
                  background: 'linear-gradient(90deg, #4caf50 0%, #388e3c 100%)',
                  transition: 'width 0.3s'
                }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}