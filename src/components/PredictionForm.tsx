import React, { useState } from 'react';
import type { PredictionInput } from '../services/diseaseService';
import { AlertCircle, Send } from 'lucide-react';

interface PredictionFormProps {
  onSubmit: (input: PredictionInput) => void;
  loading?: boolean;
}

export const PredictionForm: React.FC<PredictionFormProps> = ({
  onSubmit,
  loading = false,
}) => {
  const [formData, setFormData] = useState<PredictionInput>({
    region: 'Uttar Pradesh',
    temperature: 25,
    rainfall: 80,
    populationDensity: 400,
    waterQualityIndex: 40,
    sanitationAccess: 50,
    month: new Date().getMonth() + 1,
  });

  const indianStates = [
    'Uttar Pradesh',
    'Bihar',
    'Rajasthan',
    'Madhya Pradesh',
    'Jharkhand',
    'Tamil Nadu',
    'Chhattisgarh',
    'Assam',
    'Odisha',
    'West Bengal',
    'Karnataka',
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'region' ? value : parseFloat(value),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <AlertCircle style={{ width: '24px', height: '24px', color: '#1e40af' }} />
        <h2 className="text-2xl font-bold text-gray-800">Water Quality Risk Assessment</h2>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Region Selection */}
        <div className="form-group">
          <label htmlFor="region" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px', background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)', borderRadius: '4px', color: 'white', fontSize: '12px', fontWeight: 'bold' }}>📍</span>
            <span>Select Region/State</span>
          </label>
          <select
            id="region"
            name="region"
            value={formData.region}
            onChange={handleChange}
            style={{
              padding: '0.75rem',
              borderRadius: '0.375rem',
              border: '2px solid #e5e7eb',
              backgroundColor: 'white',
              width: '100%',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}
          >
            {indianStates.map(state => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* Environmental Factors Section */}
        <div style={{ background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem', border: '1px solid #fecaca' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#991b1b', marginBottom: '0.75rem' }}>🌡️ Environmental Factors</h3>
          
          {/* Temperature */}
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label htmlFor="temperature">Average Temperature: <span style={{ color: '#dc2626', fontWeight: 'bold' }}>{formData.temperature}°C</span></label>
            <input
              type="range"
              id="temperature"
              name="temperature"
              min="5"
              max="45"
              value={formData.temperature}
              onChange={handleChange}
              style={{
                accentColor: '#f97316',
                width: '100%',
                height: '6px',
                borderRadius: '3px'
              }}
            />
            <p className="form-help" style={{ fontSize: '0.75rem', color: '#666' }}>Optimal range: 20-30°C (Higher temp increases disease risk)</p>
          </div>

          {/* Rainfall */}
          <div className="form-group">
            <label htmlFor="rainfall">Monthly Rainfall: <span style={{ color: '#dc2626', fontWeight: 'bold' }}>{formData.rainfall}mm</span></label>
            <input
              type="range"
              id="rainfall"
              name="rainfall"
              min="0"
              max="500"
              value={formData.rainfall}
              onChange={handleChange}
              style={{
                accentColor: '#3b82f6',
                width: '100%',
                height: '6px',
                borderRadius: '3px'
              }}
            />
            <p className="form-help" style={{ fontSize: '0.75rem', color: '#666' }}>Excessive rainfall can increase waterborne diseases</p>
          </div>
        </div>

        {/* Health & Infrastructure Section */}
        <div style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem', border: '1px solid #86efac' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 'bold', color: '#166534', marginBottom: '0.75rem' }}>🏥 Health & Infrastructure</h3>
          
          {/* Population Density */}
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label htmlFor="populationDensity">Population Density: <span style={{ color: '#dc2626', fontWeight: 'bold' }}>{formData.populationDensity}/sq km</span></label>
            <input
              type="range"
              id="populationDensity"
              name="populationDensity"
              min="10"
              max="1000"
              value={formData.populationDensity}
              onChange={handleChange}
              style={{
                accentColor: '#10b981',
                width: '100%',
                height: '6px',
                borderRadius: '3px'
              }}
            />
            <p className="form-help" style={{ fontSize: '0.75rem', color: '#666' }}>Higher density increases infection spread</p>
          </div>

          {/* Water Quality Index */}
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label htmlFor="waterQualityIndex">Water Quality Index: <span style={{ color: formData.waterQualityIndex > 70 ? '#10b981' : formData.waterQualityIndex > 40 ? '#f59e0b' : '#dc2626', fontWeight: 'bold' }}>{formData.waterQualityIndex}/100</span></label>
            <input
              type="range"
              id="waterQualityIndex"
              name="waterQualityIndex"
              min="0"
              max="100"
              value={formData.waterQualityIndex}
              onChange={handleChange}
              style={{
                accentColor: '#06b6d4',
                width: '100%',
                height: '6px',
                borderRadius: '3px'
              }}
            />
            <p className="form-help" style={{ fontSize: '0.75rem', color: '#666' }}>0 = Poor | 50 = Fair | 100 = Excellent</p>
          </div>

          {/* Sanitation Access */}
          <div className="form-group">
            <label htmlFor="sanitationAccess">Sanitation Access: <span style={{ color: formData.sanitationAccess > 70 ? '#10b981' : formData.sanitationAccess > 40 ? '#f59e0b' : '#dc2626', fontWeight: 'bold' }}>{formData.sanitationAccess}%</span></label>
            <input
              type="range"
              id="sanitationAccess"
              name="sanitationAccess"
              min="0"
              max="100"
              value={formData.sanitationAccess}
              onChange={handleChange}
              style={{
                accentColor: '#8b5cf6',
                width: '100%',
                height: '6px',
                borderRadius: '3px'
              }}
            />
            <p className="form-help" style={{ fontSize: '0.75rem', color: '#666' }}>Access to improved sanitation is critical</p>
          </div>
        </div>

        {/* Month */}
        <div className="form-group">
          <label htmlFor="month" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px', background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', borderRadius: '4px', color: 'white', fontSize: '12px', fontWeight: 'bold' }}>📅</span>
            <span>Select Month (for seasonal analysis)</span>
          </label>
          <select
            id="month"
            name="month"
            value={formData.month}
            onChange={handleChange}
            style={{
              padding: '0.75rem',
              borderRadius: '0.375rem',
              border: '2px solid #e5e7eb',
              backgroundColor: 'white',
              width: '100%',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}
          >
            {[
              'January', 'February', 'March', 'April', 'May', 'June',
              'July', 'August', 'September', 'October', 'November', 'December'
            ].map((month, idx) => (
              <option key={month} value={idx + 1}>
                {month}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary"
          style={{
            marginTop: '1.5rem',
            padding: '0.875rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            width: '100%',
            fontSize: '0.875rem',
            fontWeight: '600',
            borderRadius: '0.375rem',
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.6 : 1,
            transition: 'all 0.3s ease'
          }}
        >
          <Send style={{ width: '20px', height: '20px' }} />
          {loading ? 'Analyzing Risk Factors...' : 'Get Risk Prediction'}
        </button>
      </form>

      <div style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)', padding: '1rem', borderRadius: '0.5rem', marginTop: '1.5rem', border: '1px solid #93c5fd' }}>
        <p className="text-xs text-gray-700">
          <strong>ⓘ Disclaimer:</strong> This tool provides risk assessment based on environmental and demographic factors.
          Results should be used alongside professional medical advice and WHO guidelines. Not a substitute for medical consultation.
        </p>
      </div>
    </div>
  );
};
