import React, { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import type { WaterDiseaseData } from '../services/diseaseService';
import { diseaseApiService } from '../services/diseaseService';
import { TrendingUp } from 'lucide-react';

export const DataVisualization: React.FC = () => {
  const [whoData, setWhoData] = useState<WaterDiseaseData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await diseaseApiService.getWhoData();
      setWhoData(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="card text-center" style={{ padding: '3rem' }}>
        <p className="text-gray-500">Loading visualization data...</p>
      </div>
    );
  }

  // Prepare data for incidence by region
  const incidenceByRegion = whoData.map(d => ({
    name: d.region,
    incidence: d.incidence,
    population: d.population,
  }));

  // Prepare data for disease distribution
  const diseaseDistribution = whoData.reduce((acc, d) => {
    const existing = acc.find(item => item.name === d.diseaseType);
    if (existing) {
      existing.value += d.incidence;
    } else {
      acc.push({ name: d.diseaseType, value: d.incidence });
    }
    return acc;
  }, [] as Array<{ name: string; value: number }>);

  // Prepare data for water quality and sanitation
  const qualityData = whoData.map(d => ({
    name: d.region,
    waterQuality: d.waterQuality,
    sanitation: d.sanitationAccess,
  }));

  const COLORS = ['#3b82f6', '#06b6d4', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="grid">
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <TrendingUp style={{ width: '24px', height: '24px', color: '#1e40af' }} />
        <h2 className="text-2xl font-bold text-gray-800">Regional Health Data Dashboard</h2>
      </div>

      {/* Incidence by Region */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', border: '1px solid #bae6fd' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <span style={{ fontSize: '1.25rem' }}>📊</span>
          <h3 className="text-lg font-semibold text-gray-800">Disease Incidence by Region</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={incidenceByRegion}>
            <CartesianGrid strokeDasharray="3 3" stroke="#bae6fd" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: '0.375rem' }} />
            <Bar dataKey="incidence" fill="#0284c7" name="Cases per 100,000" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-2">
        {/* Disease Type Distribution */}
        <div className="card" style={{ background: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)', border: '1px solid #d8b4fe' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <span style={{ fontSize: '1.25rem' }}>🦠</span>
            <h3 className="text-lg font-semibold text-gray-800">Disease Type Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={diseaseDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {diseaseDistribution.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#faf5ff', border: '1px solid #d8b4fe', borderRadius: '0.375rem' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Water Quality & Sanitation */}
        <div className="card" style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #e6ffed 100%)', border: '1px solid #bfdbfe' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <span style={{ fontSize: '1.25rem' }}>💧</span>
            <h3 className="text-lg font-semibold text-gray-800">Water Quality & Sanitation</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={qualityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dcfce7" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#f0fdf4', border: '1px solid #bfdbfe', borderRadius: '0.375rem' }} />
              <Legend />
              <Line type="monotone" dataKey="waterQuality" stroke="#06b6d4" name="Water Quality Index" strokeWidth={2} dot={{ fill: '#06b6d4', r: 4 }} />
              <Line type="monotone" dataKey="sanitation" stroke="#f59e0b" name="Sanitation Access (%)" strokeWidth={2} dot={{ fill: '#f59e0b', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-4">
        {[
          {
            label: 'Total Regions Covered',
            value: whoData.length,
            icon: '🗺️',
            color: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
            borderColor: '#93c5fd',
            textColor: '#1e40af',
          },
          {
            label: 'Total Population',
            value: `${(whoData.reduce((sum, d) => sum + d.population, 0) / 1_000_000).toFixed(1)}M`,
            icon: '👥',
            color: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)',
            borderColor: '#86efac',
            textColor: '#166534',
          },
          {
            label: 'Total Cases',
            value: whoData.reduce((sum, d) => sum + d.incidence, 0),
            icon: '⚠️',
            color: 'linear-gradient(135deg, #fed7aa 0%, #fdba74 100%)',
            borderColor: '#fdba74',
            textColor: '#9a3412',
          },
          {
            label: 'Avg Water Quality',
            value: `${(whoData.reduce((sum, d) => sum + d.waterQuality, 0) / whoData.length).toFixed(1)}/100`,
            icon: '💧',
            color: 'linear-gradient(135deg, #cffafe 0%, #a5f3fc 100%)',
            borderColor: '#67e8f9',
            textColor: '#164e63',
          },
        ].map((stat, idx) => (
          <div key={idx} className="card" style={{
            background: stat.color,
            border: `1px solid ${stat.borderColor}`,
            padding: '1.25rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '1.5rem' }}>{stat.icon}</span>
              <p className="text-gray-600 text-sm font-semibold">{stat.label}</p>
            </div>
            <p className="text-3xl font-bold" style={{ color: stat.textColor }}>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
