import axios from 'axios';

// Types for API responses
export interface WaterDiseaseData {
  region: string;
  diseaseType: string;
  incidence: number;
  year: number;
  population: number;
  waterQuality: number; // 0-100
  sanitationAccess: number; // 0-100
}

export interface PredictionInput {
  region: string;
  temperature: number;
  rainfall: number;
  populationDensity: number;
  waterQualityIndex: number;
  sanitationAccess: number;
  month: number;
}

export interface PredictionResult {
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  probability: number;
  recommendedDiseases: string[];
  recommendations: string[];
  confidenceScore: number;
}

// Mock WHO data - In production, replace with actual WHO API calls
const mockWhoData = [
  {
    region: 'Uttar Pradesh',
    diseaseType: 'Cholera',
    incidence: 245,
    year: 2023,
    population: 231_900_000,
    waterQuality: 35,
    sanitationAccess: 48,
  },
  {
    region: 'Bihar',
    diseaseType: 'Typhoid',
    incidence: 189,
    year: 2023,
    population: 128_100_000,
    waterQuality: 32,
    sanitationAccess: 42,
  },
  {
    region: 'Rajasthan',
    diseaseType: 'Diarrhea',
    incidence: 320,
    year: 2023,
    population: 81_000_000,
    waterQuality: 38,
    sanitationAccess: 50,
  },
  {
    region: 'Madhya Pradesh',
    diseaseType: 'Hepatitis A',
    incidence: 156,
    year: 2023,
    population: 85_400_000,
    waterQuality: 40,
    sanitationAccess: 52,
  },
  {
    region: 'Jharkhand',
    diseaseType: 'Waterborne Disease',
    incidence: 267,
    year: 2023,
    population: 42_800_000,
    waterQuality: 30,
    sanitationAccess: 38,
  },
  {
    region: 'Tamil Nadu',
    diseaseType: 'Typhoid',
    incidence: 142,
    year: 2023,
    population: 72_100_000,
    waterQuality: 58,
    sanitationAccess: 72,
  },
  {
    region: 'Chhattisgarh',
    diseaseType: 'Giardiasis',
    incidence: 198,
    year: 2023,
    population: 28_300_000,
    waterQuality: 42,
    sanitationAccess: 55,
  },
  {
    region: 'Assam',
    diseaseType: 'Leptospirosis',
    incidence: 276,
    year: 2023,
    population: 31_200_000,
    waterQuality: 36,
    sanitationAccess: 45,
  },
  {
    region: 'Odisha',
    diseaseType: 'Cholera',
    incidence: 204,
    year: 2023,
    population: 42_000_000,
    waterQuality: 37,
    sanitationAccess: 48,
  },
  {
    region: 'West Bengal',
    diseaseType: 'Viral Hepatitis',
    incidence: 134,
    year: 2023,
    population: 91_300_000,
    waterQuality: 55,
    sanitationAccess: 62,
  },
  {
    region: 'Karnataka',
    diseaseType: 'Diarrhea',
    incidence: 98,
    year: 2023,
    population: 61_100_000,
    waterQuality: 65,
    sanitationAccess: 70,
  },
];

class DiseaseApiService {
  
  // Fetch WHO disease incidence data
  async getWhoData(region?: string): Promise<WaterDiseaseData[]> {
    try {
      // In production, use actual WHO API
      // const response = await axios.get(`https://api.who.int/disease/incidence`);
      // For now, return mock data
      return region
        ? mockWhoData.filter(d => d.region.toLowerCase().includes(region.toLowerCase()))
        : mockWhoData;
    } catch (error) {
      console.error('Error fetching WHO data:', error);
      return mockWhoData;
    }
  }

  // Fetch climate and environmental data
  async getEnvironmentalData(
    latitude: number,
    longitude: number
  ): Promise<any> {
    try {
      // Using Open-Meteo free weather API (no authentication required)
      const response = await axios.get(
        `https://archive-api.open-meteo.com/v1/archive?latitude=${latitude}&longitude=${longitude}&start_date=2023-01-01&end_date=2023-12-31&monthly=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching environmental data:', error);
      return null;
    }
  }

  // Get sanitationand water access data (mock data based on national statistics)
  async getSanitationData(state: string): Promise<any> {
    const sanitationByState: Record<string, { access: number; waterQuality: number; coverage: number }> = {
      'Uttar Pradesh': { access: 48, waterQuality: 35, coverage: 42 },
      'Bihar': { access: 42, waterQuality: 32, coverage: 38 },
      'Rajasthan': { access: 50, waterQuality: 38, coverage: 45 },
      'Madhya Pradesh': { access: 52, waterQuality: 40, coverage: 48 },
      'Jharkhand': { access: 38, waterQuality: 30, coverage: 35 },
      'Chhattisgarh': { access: 55, waterQuality: 42, coverage: 50 },
      'Assam': { access: 45, waterQuality: 36, coverage: 40 },
      'Odisha': { access: 48, waterQuality: 37, coverage: 43 },
      'West Bengal': { access: 62, waterQuality: 55, coverage: 58 },
      'Karnataka': { access: 70, waterQuality: 65, coverage: 68 },
      'Tamil Nadu': { access: 72, waterQuality: 58, coverage: 70 },
    };

    return sanitationByState[state] || { access: 45, waterQuality: 35, coverage: 40 };
  }
}

class PredictionService {
  private readonly diseaseFactors = {
    temperature: { min: 15, max: 35, optimalForDisease: 25 },
    rainfall: { riskThreshold: 100 }, // mm
    populationDensity: { riskThreshold: 300 }, // per sq km
    waterQuality: { safeThreshold: 70 },
    sanitationAccess: { safeThreshold: 75 },
  };

  /**
   * Predict water-related disease risk based on environmental and demographic factors
   */
  predictDiseaseRisk(input: PredictionInput): PredictionResult {
    const scores = this.calculateRiskScores(input);
    const overallRisk = this.calculateOverallRisk(scores);
    const riskLevel = this.getRiskLevel(overallRisk);
    const recommendedDiseases = this.getRecommendedDiseases(input, scores);
    const recommendations = this.getRecommendations(input, riskLevel);

    return {
      riskLevel,
      probability: overallRisk,
      recommendedDiseases,
      recommendations,
      confidenceScore: this.calculateConfidenceScore(scores),
    };
  }

  private calculateRiskScores(input: PredictionInput): Record<string, number> {
    const scores: Record<string, number> = {};

    // Temperature risk (optimal disease spreading at 25°C)
    const tempDiff = Math.abs(input.temperature - this.diseaseFactors.temperature.optimalForDisease);
    scores.temperature = Math.max(0, 1 - tempDiff / 20);

    // Rainfall risk
    scores.rainfall = Math.min(1, input.rainfall / this.diseaseFactors.rainfall.riskThreshold);

    // Population density risk
    scores.populationDensity = Math.min(
      1,
      input.populationDensity / this.diseaseFactors.populationDensity.riskThreshold
    );

    // Water quality risk (inverted - lower quality = higher risk)
    scores.waterQuality = 1 - input.waterQualityIndex / 100;

    // Sanitation access risk (inverted)
    scores.sanitationAccess = 1 - input.sanitationAccess / 100;

    // Seasonal risk (higher in monsoon and post-monsoon)
    scores.seasonal = input.month >= 6 && input.month <= 10 ? 1 : 0.5;

    return scores;
  }

  private calculateOverallRisk(scores: Record<string, number>): number {
    const weights = {
      temperature: 0.15,
      rainfall: 0.2,
      populationDensity: 0.15,
      waterQuality: 0.25,
      sanitationAccess: 0.15,
      seasonal: 0.1,
    };

    let totalRisk = 0;
    for (const [key, weight] of Object.entries(weights)) {
      totalRisk += (scores[key] || 0) * weight;
    }

    return Math.min(1, totalRisk);
  }

  private getRiskLevel(probability: number): 'Low' | 'Medium' | 'High' | 'Critical' {
    if (probability >= 0.75) return 'Critical';
    if (probability >= 0.5) return 'High';
    if (probability >= 0.25) return 'Medium';
    return 'Low';
  }

  private getRecommendedDiseases(input: PredictionInput, scores: Record<string, number>): string[] {
    const diseases: string[] = [];

    if (input.waterQualityIndex < 40 && scores.waterQuality > 0.6) {
      diseases.push('Cholera', 'Typhoid');
    }
    if (input.sanitationAccess < 50 && scores.sanitationAccess > 0.5) {
      diseases.push('Diarrhea', 'Dysentery');
    }
    if (input.rainfall > 150 && input.temperature > 22) {
      diseases.push('Hepatitis A', 'Leptospirosis');
    }
    if (input.populationDensity > 300 && input.waterQualityIndex < 60) {
      diseases.push('Giardiasis', 'Cryptosporidiosis');
    }

    return [...new Set(diseases)].slice(0, 5);
  }

  private getRecommendations(input: PredictionInput, riskLevel: string): string[] {
    const recommendations: string[] = [];

    recommendations.push('Ensure access to clean drinking water through boiling or water purification');

    if (input.waterQualityIndex < 50) {
      recommendations.push('Install water filtration systems in the community');
      recommendations.push('Regular monitoring and testing of water sources required');
    }

    if (input.sanitationAccess < 60) {
      recommendations.push('Promote construction of household toilets and sanitation facilities');
      recommendations.push('Conduct hygiene awareness campaigns');
    }

    if (riskLevel === 'High' || riskLevel === 'Critical') {
      recommendations.push('Increase medical surveillance and preparedness');
      recommendations.push('Distribute oral rehydration salts and basic medications');
      recommendations.push('Establish temporary healthcare camps if needed');
    }

    if (input.rainfall > 150) {
      recommendations.push('Prepare for waterborne disease outbreaks during rainy season');
      recommendations.push('Ensure proper drainage systems in communities');
    }

    return recommendations;
  }

  private calculateConfidenceScore(scores: Record<string, number>): number {
    // Confidence based on consistency of risk signals
    const values = Object.values(scores);
    const mean = values.reduce((a, b) => a + b) / values.length;
    const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2)) / values.length;
    const stdDev = Math.sqrt(variance);

    // Lower variance = higher confidence
    return Math.max(0.5, 1 - stdDev);
  }
}

export const diseaseApiService = new DiseaseApiService();
export const predictionService = new PredictionService();
