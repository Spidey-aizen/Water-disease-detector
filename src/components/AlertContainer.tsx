import React, { useEffect } from 'react';
import { AlertTriangle, CheckCircle, Info, X } from 'lucide-react';

export interface AlertMessage {
  id: string;
  type: 'info' | 'warning' | 'critical' | 'success';
  title: string;
  message: string;
  location?: string;
  timestamp?: Date;
  autoClose?: boolean;
  duration?: number;
}

interface AlertContainerProps {
  alerts: AlertMessage[];
  onClose: (id: string) => void;
}

export const AlertContainer: React.FC<AlertContainerProps> = ({ alerts, onClose }) => {
  return (
    <div className="alert-container">
      {alerts.map(alert => (
        <Alert key={alert.id} alert={alert} onClose={() => onClose(alert.id)} />
      ))}
    </div>
  );
};

interface AlertProps {
  alert: AlertMessage;
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ alert, onClose }) => {
  useEffect(() => {
    if (alert.autoClose !== false) {
      const duration = alert.duration || 6000;
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [alert, onClose]);

  const getAlertStyle = (type: string) => {
    switch (type) {
      case 'critical':
        return {
          background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
          borderLeft: '4px solid #7f1d1d'
        };
      case 'warning':
        return {
          background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
          borderLeft: '4px solid #92400e'
        };
      case 'success':
        return {
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          borderLeft: '4px solid #064e3b'
        };
      case 'info':
      default:
        return {
          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
          borderLeft: '4px solid #1e3a8a'
        };
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle style={{ width: '20px', height: '20px', color: '#fff' }} />;
      case 'warning':
        return <AlertTriangle style={{ width: '20px', height: '20px', color: '#fff' }} />;
      case 'success':
        return <CheckCircle style={{ width: '20px', height: '20px', color: '#fff' }} />;
      case 'info':
      default:
        return <Info style={{ width: '20px', height: '20px', color: '#fff' }} />;
    }
  };

  return (
    <div
      className="alert"
      style={{
        ...getAlertStyle(alert.type),
        color: 'white',
        padding: '1rem',
        borderRadius: '0.5rem',
        marginBottom: '1rem',
        display: 'flex',
        gap: '0.75rem',
        alignItems: 'flex-start',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
        animation: 'slideIn 0.3s ease-out'
      }}
    >
      <div style={{ flexShrink: 0, marginTop: '0.25rem' }}>
        {getIcon(alert.type)}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>
          {alert.title}
          {alert.location && <span style={{ fontSize: '0.875rem', opacity: 0.9 }}> · {alert.location}</span>}
        </div>
        <div style={{ fontSize: '0.875rem', opacity: 0.95 }}>
          {alert.message}
        </div>
        {alert.timestamp && (
          <div style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '0.25rem' }}>
            {alert.timestamp.toLocaleTimeString()}
          </div>
        )}
      </div>
      <button
        onClick={onClose}
        style={{
          background: 'rgba(255, 255, 255, 0.2)',
          border: 'none',
          color: 'white',
          cursor: 'pointer',
          padding: '0.25rem',
          borderRadius: '0.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'background 0.2s',
          flexShrink: 0
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)')}
      >
        <X style={{ width: '16px', height: '16px' }} />
      </button>
    </div>
  );
};

export default AlertContainer;
