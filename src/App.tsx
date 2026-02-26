import { useState } from 'react';
import type { PredictionInput, PredictionResult } from './services/diseaseService';
import type { AlertMessage } from './components';
import { Header, PredictionForm, PredictionResults, DataVisualization, AlertContainer } from './components';
import { predictionService } from './services/diseaseService';
import { generateAlertMessagesFromPrediction } from './utils/alertGenerator';
import './App.css';

function App() {
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string>('Uttar Pradesh');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'predict' | 'dashboard'>('predict');
  const [alerts, setAlerts] = useState<AlertMessage[]>([]);

  const handlePredictionSubmit = async (input: PredictionInput) => {
    setLoading(true);
    setSelectedRegion(input.region);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800));
      const result = predictionService.predictDiseaseRisk(input);
      setPredictionResult(result);
      
      // Generate alerts
      const newAlerts = generateAlertMessagesFromPrediction(result, input.region);
      setAlerts(newAlerts);
    } catch (error) {
      console.error('Error generating prediction:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeAlert = (id: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AlertContainer alerts={alerts} onClose={removeAlert} />
      <Header />

      <main style={{ flex: 1, maxWidth: '80rem', margin: '0 auto', padding: '2rem 1rem', width: '100%' }}>
        {/* Tab Navigation */}
        <div className="tabs">
          <button
            onClick={() => setActiveTab('predict')}
            className={`tab-button ${activeTab === 'predict' ? 'active' : ''}`}
          >
            Risk Prediction
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`tab-button ${activeTab === 'dashboard' ? 'active' : ''}`}
          >
            Regional Dashboard
          </button>
        </div>

        {/* Content */}
        {activeTab === 'predict' ? (
          <div className="grid grid-2">
            <div>
              <PredictionForm onSubmit={handlePredictionSubmit} loading={loading} />
            </div>
            <div>
              <PredictionResults result={predictionResult} region={selectedRegion} />
            </div>
          </div>
        ) : (
          <div>
            <DataVisualization />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h3>About</h3>
            <p>
              Water Disease Predictor helps rural communities in India assess disease risks
              related to water quality and sanitation conditions.
            </p>
          </div>
          <div className="footer-section">
            <h3>Data Sources</h3>
            <ul>
              <li>• WHO Health Statistics</li>
              <li>• Open-Meteo Climate Data</li>
              <li>• Indian Government Health Data</li>
              <li>• Public Health Surveillance</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Disclaimer</h3>
            <p>
              This tool provides predictive analysis for educational and planning purposes.
              Always consult with healthcare professionals for medical advice.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Water Disease Predictor. Powered by public health data & open APIs.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
