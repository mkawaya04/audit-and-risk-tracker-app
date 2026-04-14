import React, { useState, useEffect } from 'react';
import { Search, Clock, CheckCircle, X, Mail, AlertTriangle } from 'lucide-react';

export default function AllActions() {
  const [actions, setActions] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    loadActions();
  }, []);

  const loadActions = () => {
    const saved = localStorage.getItem('actions-data');
    if (saved) {
      setActions(JSON.parse(saved));
    }
  };

  const deleteAction = (id) => {
    if (window.confirm('Are you sure you want to delete this action?')) {
      const updatedActions = actions.filter(action => action.id !== id);
      setActions(updatedActions);
      localStorage.setItem('actions-data', JSON.stringify(updatedActions));
    }
  };

  const toggleStatus = (id) => {
    const action = actions.find(a => a.id === id);
    const newStatus = action.status === 'open' ? 'closed' : 'open';
    
    if (newStatus === 'closed') {
      const completedDate = prompt('Enter completion date (YYYY-MM-DD):', new Date().toISOString().split('T')[0]);
      if (!completedDate) return;
      
      const updatedActions = actions.map(a =>
        a.id === id
          ? { ...a, status: 'closed', completedDate }
          : a
      );
      setActions(updatedActions);
      localStorage.setItem('actions-data', JSON.stringify(updatedActions));
    } else {
      const updatedActions = actions.map(a =>
        a.id === id
          ? { ...a, status: 'open', completedDate: '' }
          : a
      );
      setActions(updatedActions);
      localStorage.setItem('actions-data', JSON.stringify(updatedActions));
    }
  };

  const sendEmailReminder = (action) => {
    const daysLeft = getDaysUntilDue(action.dueDate);
    const isOverdue = daysLeft < 0;
    
    const actionTypeLabel = action.type === 'risk' ? 'Risk Action' : `Audit Action - ${action.auditType}`;
    
    const subject = isOverdue 
      ? `URGENT: ${actionTypeLabel} "${action.description.substring(0, 50)}" is OVERDUE by ${Math.abs(daysLeft)} days!`
      : `REMINDER: ${actionTypeLabel} Due in ${daysLeft} Day(s)`;
    
    const body = `Dear ${action.actionOwnerName},

This is an automated reminder regarding the following action that requires your attention:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ACTION DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Action Type: ${actionTypeLabel}
Priority: ${action.priority.toUpperCase()}
Description: ${action.description}
Due Date: ${new Date(action.dueDate).toLocaleDateString()}
Status: ${isOverdue ? `⚠️ OVERDUE by ${Math.abs(daysLeft)} days` : `${daysLeft} days remaining`}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${isOverdue 
  ? '⚠️ WARNING: This action is now OVERDUE! Immediate action is required.'
  : `Please ensure this action is completed by ${new Date(action.dueDate).toLocaleDateString()}.`
}

Once completed, please update the action status to "Closed" and attach any supporting documents.

Best regards,
Risk & Audit Management System

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This is an automated message.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

    const mailtoLink = `mailto:${action.actionOwnerEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_blank');
    alert(`Email reminder opened for ${action.actionOwnerName}!`);
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: { bg: '#e8f5e9', border: '#4caf50', text: '#2e7d32' },
      medium: { bg: '#fff3e0', border: '#ff9800', text: '#e65100' },
      high: { bg: '#ffe0b2', border: '#ff5722', text: '#bf360c' },
      critical: { bg: '#ffebee', border: '#f44336', text: '#b71c1c' }
    };
    return colors[priority] || colors.medium;
  };

  const getPriorityLabel = (priority) => {
    const labels = {
      low: '🟢 Low',
      medium: '🟡 Medium',
      high: '🟠 High',
      critical: '🔴 Critical'
    };
    return labels[priority] || labels.medium;
  };

  const getTypeLabel = (action) => {
    if (action.type === 'risk') {
      return '⚠️ Risk';
    } else {
      return `📋 ${action.auditType}`;
    }
  };

  // Filter logic
  const filteredActions = actions.filter(action => {
    const matchesSearch = action.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         action.actionOwnerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (action.auditType && action.auditType.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesStatus = filterStatus === 'all' || action.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || action.priority === filterPriority;
    const matchesType = filterType === 'all' || action.type === filterType;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesType;
  });

  const openActions = filteredActions.filter(a => a.status === 'open');
  const closedActions = filteredActions.filter(a => a.status === 'closed');

  return (
    <div>
      {/* Search and Filters */}
      <div style={{
        background: 'white',
        borderRadius: '25px',
        padding: '30px',
        marginBottom: '30px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '16px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '10px' }}>
              <Search size={20} style={{ display: 'inline', marginRight: '8px' }} />
              Search Actions
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by description, owner, or audit type..."
              style={{
                width: '100%',
                padding: '15px',
                border: '2px solid #bdc3c7',
                borderRadius: '12px',
                fontSize: '18px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '16px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '10px' }}>
              Type
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              style={{
                width: '100%',
                padding: '15px',
                border: '2px solid #bdc3c7',
                borderRadius: '12px',
                fontSize: '18px',
                boxSizing: 'border-box'
              }}
            >
              <option value="all">All Types</option>
              <option value="risk">⚠️ Risk</option>
              <option value="audit">📋 Audit</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '16px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '10px' }}>
              Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{
                width: '100%',
                padding: '15px',
                border: '2px solid #bdc3c7',
                borderRadius: '12px',
                fontSize: '18px',
                boxSizing: 'border-box'
              }}
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '16px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '10px' }}>
              Priority
            </label>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              style={{
                width: '100%',
                padding: '15px',
                border: '2px solid #bdc3c7',
                borderRadius: '12px',
                fontSize: '18px',
                boxSizing: 'border-box'
              }}
            >
              <option value="all">All Priorities</option>
              <option value="critical">🔴 Critical</option>
              <option value="high">🟠 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>
        </div>
        
        <p style={{ marginTop: '20px', fontSize: '16px', color: '#7f8c8d' }}>
          Showing {filteredActions.length} of {actions.length} actions
        </p>
      </div>

      {/* Actions Display */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        {/* Open Actions */}
        <div>
          <h2 style={{ 
            fontSize: '36px', 
            fontWeight: 'bold', 
            color: 'white', 
            marginBottom: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '15px'
          }}>
            <Clock size={40} />
            Open Actions ({openActions.length})
          </h2>
          {openActions.length === 0 ? (
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '50px',
              textAlign: 'center',
              boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
            }}>
              <CheckCircle size={60} color="#27ae60" style={{ margin: '0 auto 20px' }} />
              <p style={{ fontSize: '22px', color: '#7f8c8d', margin: 0 }}>
                {searchQuery || filterStatus !== 'all' || filterPriority !== 'all' || filterType !== 'all'
                  ? 'No actions match your filters' 
                  : 'No open actions!'}
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              {openActions.map(action => {
                const daysLeft = getDaysUntilDue(action.dueDate);
                const isOverdue = daysLeft < 0;
                const priorityColors = getPriorityColor(action.priority);
                
                return (
                  <div key={action.id} style={{
                    background: isOverdue ? '#ffebee' : 'white',
                    borderRadius: '20px',
                    padding: '30px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                    border: isOverdue ? '3px solid #e74c3c' : '3px solid #bdc3c7'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px', flexWrap: 'wrap' }}>
                          <span style={{
                            background: priorityColors.bg,
                            color: priorityColors.text,
                            padding: '8px 16px',
                            borderRadius: '20px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            border: `2px solid ${priorityColors.border}`
                          }}>
                            {getPriorityLabel(action.priority)}
                          </span>
                          <span style={{
                            background: action.type === 'risk' ? '#ffebee' : '#e3f2fd',
                            color: action.type === 'risk' ? '#c62828' : '#1565c0',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            border: action.type === 'risk' ? '2px solid #ef5350' : '2px solid #42a5f5'
                          }}>
                            {getTypeLabel(action)}
                          </span>
                        </div>
                        <h3 style={{ fontSize: '22px', fontWeight: 'bold', margin: '10px 0', color: '#2c3e50' }}>
                          {action.description.substring(0, 80)}{action.description.length > 80 ? '...' : ''}
                        </h3>
                      </div>
                      <button
                        onClick={() => deleteAction(action.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#e74c3c'
                        }}
                      >
                        <X size={28} />
                      </button>
                    </div>
                    
                    <div style={{ 
                      background: '#f8f9fa', 
                      padding: '20px', 
                      borderRadius: '12px', 
                      marginBottom: '20px'
                    }}>
                      <p style={{ fontSize: '16px', color: '#34495e', margin: '5px 0', lineHeight: '1.6' }}>
                        {action.description}
                      </p>
                    </div>

                    <div style={{ fontSize: '16px', color: '#7f8c8d', marginBottom: '15px' }}>
                      <p style={{ margin: '5px 0' }}><strong>Owner:</strong> {action.actionOwnerName}</p>
                      <p style={{ margin: '5px 0' }}><strong>Email:</strong> {action.actionOwnerEmail}</p>
                      <p style={{ margin: '5px 0' }}><strong>Due Date:</strong> {new Date(action.dueDate).toLocaleDateString()}</p>
                      <p style={{ margin: '5px 0' }}><strong>Created:</strong> {new Date(action.createdAt).toLocaleDateString()}</p>
                      {isOverdue && (
                        <div style={{
                          background: '#ffebee',
                          padding: '15px',
                          borderRadius: '10px',
                          marginTop: '10px',
                          border: '2px solid #e74c3c'
                        }}>
                          <p style={{ 
                            margin: 0, 
                            fontWeight: 'bold',
                            fontSize: '18px',
                            color: '#c0392b',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                          }}>
                            <AlertTriangle size={24} />
                            OVERDUE by {Math.abs(daysLeft)} days!
                          </p>
                        </div>
                      )}
                      {!isOverdue && (
                        <p style={{ 
                          margin: '10px 0 0 0', 
                          fontWeight: 'bold',
                          fontSize: '18px',
                          color: '#27ae60'
                        }}>
                          ⏰ {daysLeft} days remaining
                        </p>
                      )}
                    </div>
                    
                    <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                      <button
                        onClick={() => toggleStatus(action.id)}
                        style={{
                          background: 'linear-gradient(135deg, #27ae60 0%, #229954 100%)',
                          color: 'white',
                          padding: '12px 25px',
                          borderRadius: '10px',
                          border: 'none',
                          fontSize: '18px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px'
                        }}
                      >
                        <CheckCircle size={20} />
                        Mark Closed
                      </button>
                      <button
                        onClick={() => sendEmailReminder(action)}
                        style={{
                          background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
                          color: 'white',
                          padding: '12px 25px',
                          borderRadius: '10px',
                          border: 'none',
                          fontSize: '18px',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px'
                        }}
                      >
                        <Mail size={20} />
                        Send Reminder
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Closed Actions */}
        <div>
          <h2 style={{ 
            fontSize: '36px', 
            fontWeight: 'bold', 
            color: 'white', 
            marginBottom: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '15px'
          }}>
            <CheckCircle size={40} />
            Closed Actions ({closedActions.length})
          </h2>
          {closedActions.length === 0 ? (
            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '50px',
              textAlign: 'center',
              boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
            }}>
              <p style={{ fontSize: '22px', color: '#7f8c8d', margin: 0 }}>
                {searchQuery || filterStatus !== 'all' || filterPriority !== 'all' || filterType !== 'all'
                  ? 'No closed actions match your filters' 
                  : 'No closed actions yet'}
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
              {closedActions.map(action => {
                const priorityColors = getPriorityColor(action.priority);
                
                return (
                  <div key={action.id} style={{
                    background: '#d5f4e6',
                    borderRadius: '20px',
                    padding: '30px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                    border: '3px solid #27ae60'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px', flexWrap: 'wrap' }}>
                          <span style={{
                            background: priorityColors.bg,
                            color: priorityColors.text,
                            padding: '8px 16px',
                            borderRadius: '20px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            border: `2px solid ${priorityColors.border}`
                          }}>
                            {getPriorityLabel(action.priority)}
                          </span>
                          <span style={{
                            background: action.type === 'risk' ? '#ffebee' : '#e3f2fd',
                            color: action.type === 'risk' ? '#c62828' : '#1565c0',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            border: action.type === 'risk' ? '2px solid #ef5350' : '2px solid #42a5f5'
                          }}>
                            {getTypeLabel(action)}
                          </span>
                        </div>
                        <h3 style={{ fontSize: '22px', fontWeight: 'bold', margin: '10px 0', color: '#2c3e50' }}>
                          {action.description.substring(0, 80)}{action.description.length > 80 ? '...' : ''}
                        </h3>
                      </div>
                      <button
                        onClick={() => deleteAction(action.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#e74c3c'
                        }}
                      >
                        <X size={28} />
                      </button>
                    </div>
                    
                    <div style={{ 
                      background: '#ffffff', 
                      padding: '20px', 
                      borderRadius: '12px', 
                      marginBottom: '20px'
                    }}>
                      <p style={{ fontSize: '16px', color: '#34495e', margin: '5px 0', lineHeight: '1.6' }}>
                        {action.description}
                      </p>
                    </div>

                    <div style={{ fontSize: '16px', color: '#2c3e50', marginBottom: '15px' }}>
                      <p style={{ margin: '5px 0' }}><strong>Completed by:</strong> {action.actionOwnerName}</p>
                      <p style={{ margin: '5px 0' }}><strong>Completion Date:</strong> {action.completedDate ? new Date(action.completedDate).toLocaleDateString() : 'N/A'}</p>
                      <p style={{ margin: '5px 0' }}><strong>Original Due Date:</strong> {new Date(action.dueDate).toLocaleDateString()}</p>
                    </div>
                    
                    <button
                      onClick={() => toggleStatus(action.id)}
                      style={{
                        background: '#e67e22',
                        color: 'white',
                        padding: '12px 25px',
                        borderRadius: '10px',
                        border: 'none',
                        fontSize: '18px',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                      }}
                    >
                      Reopen Action
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}