import React from 'react';
import type { PredictionResult } from '../services/diseaseService';
import { AlertTriangle, CheckCircle, Lightbulb, Activity, MapPin, TrendingUp } from 'lucide-react';

interface PredictionResultsProps {
  result: PredictionResult | null;
  region?: string;
}

export const PredictionResults: React.FC<PredictionResultsProps> = ({ result, region = 'Selected Area' }) => {
  if (!result) {
    return (
      <div className="card text-center" style={{ padding: '3rem' }}>
        <p className="text-gray-500 text-lg">
          Submit the form to see disease risk predictions
        </p>
      </div>
    );
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low':
        return 'bg-green-50';
      case 'Medium':
        return 'bg-yellow-50';
      case 'High':
        return 'bg-orange-50';
      case 'Critical':
        return 'bg-red-50';
      default:
        return 'bg-gray-50';
    }
  };

  const getRiskTextColor = (level: string) => {
    switch (level) {
      case 'Low':
        return '#22c55e';
      case 'Medium':
        return '#ca8a04';
      case 'High':
        return '#ea580c';
      case 'Critical':
        return '#dc2626';
      default:
        return '#64748b';
    }
  };

  return (
    <div className="grid">
      {/* Risk Level Card */}
      <div className={`card border-left ${getRiskColor(result.riskLevel)}`} style={{borderLeftColor: getRiskTextColor(result.riskLevel)}}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <MapPin style={{ width: '18px', height: '18px', color: 'var(--gray-600)' }} />
              <span className="text-sm text-gray-600">{region}</span>
            </div>
            <h2 className="text-2xl font-bold mb-3">Risk Assessment Results</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div className={`status-indicator ${result.riskLevel.toLowerCase()}`}>
                {result.riskLevel} Risk
              </div>
              <span className={`badge badge-${result.probability > 0.75 ? 'danger' : result.probability > 0.5 ? 'warning' : result.probability > 0.25 ? 'info' : 'success'}`}>
                {(result.probability * 100).toFixed(0)}% Risk
              </span>
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span className="text-sm font-semibold text-gray-700">Disease Probability Score</span>
            <span className="text-lg font-bold" style={{ color: getRiskTextColor(result.riskLevel) }}>
              {(result.probability * 100).toFixed(1)}%
            </span>
          </div>
          <div className="progress-bar">
            <div
              className={`progress-bar-fill ${result.riskLevel.toLowerCase()}`}
              style={{
                width: `${result.probability * 100}%`,
                backgroundColor: getRiskTextColor(result.riskLevel)
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem' }}>
            <span className="text-xs text-gray-500">Low</span>
            <span className="text-xs text-gray-500">Medium</span>
            <span className="text-xs text-gray-500">High</span>
            <span className="text-xs text-gray-500">Critical</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginTop: '1.5rem' }}>
          <div className="info-box">
            <Activity style={{ width: '20px', height: '20px', color: 'var(--primary)', flexShrink: 0, marginTop: '0.25rem' }} />
            <div>
              <div className="text-xs text-gray-600">Confidence Score</div>
              <div className="font-bold text-sm">{(result.confidenceScore * 100).toFixed(1)}%</div>
            </div>
          </div>
          <div className="info-box">
            <TrendingUp style={{ width: '20px', height: '20px', color: 'var(--secondary)', flexShrink: 0, marginTop: '0.25rem' }} />
            <div>
              <div className="text-xs text-gray-600">Assessment Quality</div>
              <div className="font-bold text-sm">
                {result.confidenceScore > 0.8 ? 'Excellent' : result.confidenceScore > 0.6 ? 'Good' : 'Fair'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Likely Diseases */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <AlertTriangle style={{ width: '24px', height: '24px', color: '#dc2626' }} />
          <h3 className="text-xl font-bold text-gray-800">Disease Risk Profile</h3>
        </div>
        {result.recommendedDiseases.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.75rem'
          }}>
            {result.recommendedDiseases.map((disease, idx) => (
              <div
                key={idx}
                style={{
                  padding: '0.75rem',
                  background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
                  border: '1px solid #fca5a5',
                  borderRadius: '0.375rem',
                  textAlign: 'center',
                  fontWeight: '600',
                  color: '#991b1b',
                  fontSize: '0.875rem'
                }}
              >
                🦠 {disease}
              </div>
            ))}
          </div>
        ) : (
          <div className="info-box highlight">
            <CheckCircle style={{ width: '20px', height: '20px', color: '#10b981' }} />
            <div>
              <div className="text-sm font-semibold">No specific diseases identified</div>
              <div className="text-xs text-gray-600 mt-1">Risk factors are within safe parameters</div>
            </div>
          </div>
        )}
      </div>

      {/* Recommendations */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Lightbulb style={{ width: '24px', height: '24px', color: '#ca8a04' }} />
          <h3 className="text-xl font-bold text-gray-800">Health & Safety Recommendations</h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {result.recommendations.map((rec, idx) => (
            <div
              key={idx}
              style={{
                padding: '0.75rem',
                background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                border: '1px solid #fcd34d',
                borderRadius: '0.375rem',
                borderLeft: '4px solid #f59e0b',
                fontSize: '0.875rem',
                color: '#78350f'
              }}
            >
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <span style={{ fontWeight: 'bold', minWidth: '1.25rem', color: '#ca8a04' }}>✓</span>
                <span>{rec}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Information Box */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)', border: '1px solid #93c5fd', marginTop: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <div style={{ fontSize: '1.25rem' }}>ℹ️</div>
          <div>
            <div className="font-semibold text-gray-800" style={{ marginBottom: '0.25rem' }}>Data Sources & Information</div>
            <p className="text-sm text-gray-700">
              This prediction is based on WHO health data, environmental factors, and demographic information. 
              Regular updates are made quarterly. For the latest health advisories, visit the official WHO website.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
