import type { PredictionResult } from '../services/diseaseService';
import type { AlertMessage } from '../components/AlertContainer';

export const generateAlertMessagesFromPrediction = (
  result: PredictionResult,
  region: string
): AlertMessage[] => {
  const alerts: AlertMessage[] = [];
  const timestamp = new Date();

  // Create main risk alert
  if (result.riskLevel === 'Critical') {
    alerts.push({
      id: `critical-alert-${timestamp.getTime()}`,
      type: 'critical',
      title: '🚨 CRITICAL HEALTH ALERT',
      message: `Severe waterborne disease risk detected in ${region}. Immediate action required. Contact local health authorities immediately.`,
      location: region,
      timestamp,
      autoClose: false,
    });
  } else if (result.riskLevel === 'High') {
    alerts.push({
      id: `high-alert-${timestamp.getTime()}`,
      type: 'warning',
      title: '⚠️ HIGH RISK WARNING',
      message: `High waterborne disease risk in ${region}. Enhanced precautions recommended. Ensure safe drinking water access.`,
      location: region,
      timestamp,
      duration: 8000,
    });
  } else if (result.riskLevel === 'Medium') {
    alerts.push({
      id: `medium-alert-${timestamp.getTime()}`,
      type: 'info',
      title: 'ℹ️ MODERATE RISK NOTICE',
      message: `Moderate disease risk in ${region}. Standard hygiene practices recommended. Monitor water quality.`,
      location: region,
      timestamp,
      duration: 6000,
    });
  } else {
    alerts.push({
      id: `low-alert-${timestamp.getTime()}`,
      type: 'success',
      title: '✓ LOW RISK STATUS',
      message: `Low waterborne disease risk in ${region}. Maintain current safety measures and hygiene practices.`,
      location: region,
      timestamp,
      duration: 5000,
    });
  }

  // Add specific disease warnings
  if (result.recommendedDiseases.length > 0) {
    const diseaseList = result.recommendedDiseases.slice(0, 3).join(', ');
    alerts.push({
      id: `disease-alert-${timestamp.getTime()}`,
      type: result.riskLevel === 'Critical' || result.riskLevel === 'High' ? 'warning' : 'info',
      title: '🦠 Disease Risk Alert',
      message: `Watch for symptoms of: ${diseaseList}. Seek immediate medical care if symptoms appear.`,
      location: region,
      timestamp: new Date(timestamp.getTime() + 100),
      duration: 7000,
    });
  }

  // Add public health advisory
  if (result.probability > 0.5) {
    const waterQualityMsg = result.probability > 0.75
      ? 'Critical water quality issues detected'
      : 'Water quality concerns identified';
    
    alerts.push({
      id: `advisory-alert-${timestamp.getTime()}`,
      type: result.probability > 0.75 ? 'critical' : 'warning',
      title: '💧 Water Quality Advisory',
      message: `${waterQualityMsg}. Boil water before consumption and implement additional sanitation measures.`,
      location: region,
      timestamp: new Date(timestamp.getTime() + 200),
      duration: 7000,
    });
  }

  return alerts;
};

export const generateCommunityAlert = (region: string, riskLevel: string): string => {
  const baseMessage = `Health Alert for ${region}`;
  
  switch (riskLevel) {
    case 'Critical':
      return `🚨 ${baseMessage}: CRITICAL RISK - Waterborne disease outbreak risk is high. Boil all water. Seek medical help. Call local health department +91-1080.`;
    case 'High':
      return `⚠️ ${baseMessage}: HIGH RISK - Waterborne disease risk elevated. Use boiled/treated water. Maintain hygiene. Monitor for symptoms.`;
    case 'Medium':
      return `ℹ️ ${baseMessage}: MODERATE RISK - Practice safe water practices. Maintain good sanitation. Watch for symptoms.`;
    case 'Low':
      return `✓ ${baseMessage}: LOW RISK - Continue standard hygiene. Maintain current water safety measures.`;
    default:
      return `Health Advisory for ${region}: Stay vigilant with water safety practices.`;
  }
};
