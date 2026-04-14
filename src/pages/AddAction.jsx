import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function AddAction() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    type: '', // 'risk' or 'audit'
    auditType: '', // Only for audit actions
    description: '',
    priority: 'medium',
    actionOwnerName: '',
    actionOwnerEmail: '',
    dueDate: '',
    status: 'open',
    completedDate: '',
    supportingDocuments: []
  });

  const auditTypes = [
    'Finance',
    'Procurement',
    'Programs',
    'Sponsorship',
    'Child Protection',
    'Human Resources',
    'IT & Cybersecurity',
    'Compliance',
    'Operations'
  ];

  const handleInputChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleNext = () => {
    if (step === 1 && !formData.type) {
      alert('Please select an action type (Risk or Audit)');
      return;
    }
    if (step === 2 && formData.type === 'audit' && !formData.auditType) {
      alert('Please select an audit type');
      return;
    }
    if (step === 2 && !formData.description) {
      alert('Please provide a description');
      return;
    }
    if (step === 3 && !formData.priority) {
      alert('Please select a priority level');
      return;
    }
    if (step === 4) {
      if (!formData.actionOwnerName || !formData.actionOwnerEmail || !formData.dueDate) {
        alert('Please fill in all required fields');
        return;
      }
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    // Validate final step
    if (!formData.status) {
      alert('Please select an action status');
      return;
    }

    if (formData.status === 'closed' && !formData.completedDate) {
      alert('Please provide the completion date for closed actions');
      return;
    }

    // Save to localStorage
    const saved = localStorage.getItem('actions-data');
    const actions = saved ? JSON.parse(saved) : [];
    
    const newAction = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString()
    };

    actions.push(newAction);
    localStorage.setItem('actions-data', JSON.stringify(actions));

    alert('✅ Action created successfully!');
    navigate('/actions');
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '30px',
      padding: '60px',
      boxShadow: '0 25px 50px rgba(0,0,0,0.3)'
    }}>
      {/* Progress Bar */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: step >= s ? 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)' : '#ecf0f1',
                color: step >= s ? 'white' : '#7f8c8d',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                fontWeight: 'bold',
                border: step === s ? '4px solid #3498db' : 'none'
              }}>
                {step > s ? <CheckCircle size={30} /> : s}
              </div>
              {s < 5 && (
                <div style={{
                  flex: 1,
                  height: '4px',
                  background: step > s ? '#3498db' : '#ecf0f1',
                  margin: '0 10px'
                }} />
              )}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#7f8c8d', fontWeight: '600' }}>
          <span>Type</span>
          <span>Details</span>
          <span>Priority</span>
          <span>Owner</span>
          <span>Status</span>
        </div>
      </div>

      {/* Step 1: Action Type */}
      {step === 1 && (
        <div>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '20px', color: '#2c3e50' }}>
            Select Action Type
          </h2>
          <p style={{ fontSize: '18px', color: '#7f8c8d', marginBottom: '40px' }}>
            Choose whether this is a Risk or Audit action
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            <button
              onClick={() => handleInputChange('type', 'risk')}
              style={{
                padding: '60px',
                borderRadius: '20px',
                border: formData.type === 'risk' ? '4px solid #3498db' : '3px solid #bdc3c7',
                background: formData.type === 'risk' ? '#ebf5fb' : 'white',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '60px', marginBottom: '20px' }}>⚠️</div>
              <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '10px' }}>Risk Action</h3>
              <p style={{ fontSize: '16px', color: '#7f8c8d' }}>
                Identify and manage potential risks to the organization
              </p>
            </button>

            <button
              onClick={() => handleInputChange('type', 'audit')}
              style={{
                padding: '60px',
                borderRadius: '20px',
                border: formData.type === 'audit' ? '4px solid #3498db' : '3px solid #bdc3c7',
                background: formData.type === 'audit' ? '#ebf5fb' : 'white',
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '60px', marginBottom: '20px' }}>📋</div>
              <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '10px' }}>Audit Action</h3>
              <p style={{ fontSize: '16px', color: '#7f8c8d' }}>
                Track audit findings and compliance requirements
              </p>
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Audit Type or Risk Description */}
      {step === 2 && (
        <div>
          {formData.type === 'audit' ? (
            <>
              <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '20px', color: '#2c3e50' }}>
                Select Audit Type
              </h2>
              <p style={{ fontSize: '18px', color: '#7f8c8d', marginBottom: '40px' }}>
                Choose the category that best describes this audit action
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '40px' }}>
                {auditTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => handleInputChange('auditType', type)}
                    style={{
                      padding: '30px',
                      borderRadius: '15px',
                      border: formData.auditType === type ? '3px solid #3498db' : '2px solid #bdc3c7',
                      background: formData.auditType === type ? '#ebf5fb' : 'white',
                      cursor: 'pointer',
                      fontSize: '18px',
                      fontWeight: 'bold',
                      color: '#2c3e50',
                      transition: 'all 0.2s'
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '20px', color: '#2c3e50' }}>
                Risk Description
              </h2>
              <p style={{ fontSize: '18px', color: '#7f8c8d', marginBottom: '40px' }}>
                Describe the risk in detail
              </p>
            </>
          )}

          <div>
            <label style={{ display: 'block', fontSize: '20px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '15px' }}>
              {formData.type === 'audit' ? 'Brief Description / Summary *' : 'Risk Description *'}
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              style={{
                width: '100%',
                padding: '20px',
                border: '3px solid #95a5a6',
                borderRadius: '15px',
                fontSize: '18px',
                backgroundColor: 'white',
                boxSizing: 'border-box',
                fontFamily: 'inherit',
                minHeight: '200px'
              }}
              placeholder={formData.type === 'audit' 
                ? 'Provide a brief summary of the audit finding and required action...' 
                : 'Describe the risk, its potential impact, and context...'}
            />
          </div>
        </div>
      )}

      {/* Step 3: Priority Level */}
      {step === 3 && (
        <div>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '20px', color: '#2c3e50' }}>
            Priority Level
          </h2>
          <p style={{ fontSize: '18px', color: '#7f8c8d', marginBottom: '40px' }}>
            Select the urgency and importance of this action
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
            {[
              { value: 'low', label: '🟢 Low Priority', desc: 'Can be addressed in due course', color: '#4caf50' },
              { value: 'medium', label: '🟡 Medium Priority', desc: 'Should be addressed soon', color: '#ff9800' },
              { value: 'high', label: '🟠 High Priority', desc: 'Requires prompt attention', color: '#ff5722' },
              { value: 'critical', label: '🔴 Critical Priority', desc: 'Immediate action required', color: '#e74c3c' }
            ].map((priority) => (
              <button
                key={priority.value}
                onClick={() => handleInputChange('priority', priority.value)}
                style={{
                  padding: '40px',
                  borderRadius: '20px',
                  border: formData.priority === priority.value ? `4px solid ${priority.color}` : '3px solid #bdc3c7',
                  background: formData.priority === priority.value ? `${priority.color}15` : 'white',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s'
                }}
              >
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '10px' }}>
                  {priority.label}
                </h3>
                <p style={{ fontSize: '16px', color: '#7f8c8d' }}>
                  {priority.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 4: Action Owner */}
      {step === 4 && (
        <div>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '20px', color: '#2c3e50' }}>
            Action Owner Details
          </h2>
          <p style={{ fontSize: '18px', color: '#7f8c8d', marginBottom: '40px' }}>
            Who is responsible for completing this action?
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '20px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '15px' }}>
                Owner Name *
              </label>
              <input
                type="text"
                value={formData.actionOwnerName}
                onChange={(e) => handleInputChange('actionOwnerName', e.target.value)}
                style={{
                  width: '100%',
                  padding: '20px',
                  border: '3px solid #95a5a6',
                  borderRadius: '15px',
                  fontSize: '18px',
                  backgroundColor: 'white',
                  boxSizing: 'border-box'
                }}
                placeholder="John Doe"
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '20px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '15px' }}>
                Owner Email *
              </label>
              <input
                type="email"
                value={formData.actionOwnerEmail}
                onChange={(e) => handleInputChange('actionOwnerEmail', e.target.value)}
                style={{
                  width: '100%',
                  padding: '20px',
                  border: '3px solid #95a5a6',
                  borderRadius: '15px',
                  fontSize: '18px',
                  backgroundColor: 'white',
                  boxSizing: 'border-box'
                }}
                placeholder="john.doe@company.com"
              />
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '20px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '15px' }}>
                Due Date *
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => handleInputChange('dueDate', e.target.value)}
                style={{
                  width: '100%',
                  padding: '20px',
                  border: '3px solid #95a5a6',
                  borderRadius: '15px',
                  fontSize: '18px',
                  backgroundColor: 'white',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Status */}
      {step === 5 && (
        <div>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '20px', color: '#2c3e50' }}>
            Action Status
          </h2>
          <p style={{ fontSize: '18px', color: '#7f8c8d', marginBottom: '40px' }}>
            Is this action open or already closed?
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
            <button
              onClick={() => handleInputChange('status', 'open')}
              style={{
                padding: '50px',
                borderRadius: '20px',
                border: formData.status === 'open' ? '4px solid #f39c12' : '3px solid #bdc3c7',
                background: formData.status === 'open' ? '#fef5e7' : 'white',
                cursor: 'pointer',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '60px', marginBottom: '20px' }}>🔓</div>
              <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2c3e50' }}>Open</h3>
              <p style={{ fontSize: '16px', color: '#7f8c8d', marginTop: '10px' }}>
                Action is pending and needs to be completed
              </p>
            </button>

            <button
              onClick={() => handleInputChange('status', 'closed')}
              style={{
                padding: '50px',
                borderRadius: '20px',
                border: formData.status === 'closed' ? '4px solid #27ae60' : '3px solid #bdc3c7',
                background: formData.status === 'closed' ? '#eafaf1' : 'white',
                cursor: 'pointer',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '60px', marginBottom: '20px' }}>✅</div>
              <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#2c3e50' }}>Closed</h3>
              <p style={{ fontSize: '16px', color: '#7f8c8d', marginTop: '10px' }}>
                Action has been completed
              </p>
            </button>
          </div>

          {formData.status === 'closed' && (
            <div>
              <label style={{ display: 'block', fontSize: '20px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '15px' }}>
                Completion Date *
              </label>
              <input
                type="date"
                value={formData.completedDate}
                onChange={(e) => handleInputChange('completedDate', e.target.value)}
                style={{
                  width: '100%',
                  padding: '20px',
                  border: '3px solid #95a5a6',
                  borderRadius: '15px',
                  fontSize: '18px',
                  backgroundColor: 'white',
                  boxSizing: 'border-box',
                  marginBottom: '30px'
                }}
              />

              <label style={{ display: 'block', fontSize: '20px', fontWeight: 'bold', color: '#2c3e50', marginBottom: '15px' }}>
                Supporting Documents (Optional)
              </label>
              <div style={{
                padding: '40px',
                border: '3px dashed #bdc3c7',
                borderRadius: '15px',
                textAlign: 'center',
                background: '#f8f9fa',
                cursor: 'pointer'
              }}>
                <p style={{ fontSize: '18px', color: '#7f8c8d', marginBottom: '10px' }}>
                  📎 Attach supporting documents
                </p>
                <p style={{ fontSize: '14px', color: '#95a5a6' }}>
                  (File upload feature - for now, you can note document names in the description)
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Navigation Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '50px' }}>
        <button
          onClick={handleBack}
          disabled={step === 1}
          style={{
            padding: '18px 40px',
            borderRadius: '15px',
            border: 'none',
            fontSize: '20px',
            fontWeight: 'bold',
            cursor: step === 1 ? 'not-allowed' : 'pointer',
            background: step === 1 ? '#ecf0f1' : '#95a5a6',
            color: step === 1 ? '#bdc3c7' : 'white',
            transition: 'all 0.2s'
          }}
        >
          ← Back
        </button>

        {step < 5 ? (
          <button
            onClick={handleNext}
            style={{
              padding: '18px 40px',
              borderRadius: '15px',
              border: 'none',
              fontSize: '20px',
              fontWeight: 'bold',
              cursor: 'pointer',
              background: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
              color: 'white',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Next →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            style={{
              padding: '18px 40px',
              borderRadius: '15px',
              border: 'none',
              fontSize: '20px',
              fontWeight: 'bold',
              cursor: 'pointer',
              background: 'linear-gradient(135deg, #27ae60 0%, #229954 100%)',
              color: 'white',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            ✓ Create Action
          </button>
        )}
      </div>
    </div>
  );
}