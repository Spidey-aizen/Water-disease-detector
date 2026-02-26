import React from 'react';
import { Droplet } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header style={{
      background: 'linear-gradient(135deg, #1e40af 0%, #0284c7 50%, #06b6d4 100%)',
      padding: '2rem 1.5rem',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      marginBottom: '2rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            padding: '0.75rem',
            borderRadius: '0.5rem',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Droplet style={{ width: '32px', height: '32px', color: 'white' }} />
          </div>
          <div>
            <h1 style={{ color: 'white', fontSize: '1.875rem', fontWeight: 'bold', margin: '0' }}>
              💧 Water Disease Predictor
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', margin: '0.25rem 0 0 0', fontSize: '0.875rem', fontWeight: '500' }}>
              🌾 Rural Health Monitoring for India
            </p>
          </div>
        </div>
        <div style={{
          color: 'rgba(255, 255, 255, 0.9)',
          textAlign: 'right',
          fontSize: '0.875rem'
        }}>
          <p style={{ margin: '0' }}>🤝 Powered by WHO & Health Data</p>
          <p style={{ margin: '0.25rem 0 0 0', color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.75rem' }}>Updated Quarterly</p>
        </div>
      </div>
    </header>
  );
};
