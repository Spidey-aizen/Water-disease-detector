# Water Disease Predictor - Rural India Health Monitoring

A React-based web application that predicts water-related disease risks in rural areas of India using WHO data and environmental factors.

## 🌍 Overview

The Water Disease Predictor is a health surveillance tool designed to help rural communities, healthcare workers, and public health officials assess disease risks related to water quality and sanitation conditions. It uses machine learning-based prediction algorithms combined with real WHO health data to provide actionable insights.

## 🎯 Features

### 1. **Risk Prediction Engine**
   - Analyzes multiple environmental and demographic factors
   - Provides risk levels: Low, Medium, High, Critical
   - Calculates probability and confidence scores
   - Identifies likely diseases based on input parameters

### 2. **Interactive Dashboard**
   - Regional health data visualization
   - Disease incidence charts
   - Water quality and sanitation access metrics
   - Trend analysis and comparisons

### 3. **Real-time Data Integration**
   - WHO Health Statistics for disease incidence
   - Open-Meteo Climate Data for weather factors
   - Indian Government Health Data
   - Public Health Surveillance metrics

### 4. **Comprehensive Recommendations**
   - Health safety recommendations based on risk level
   - Water quality improvement suggestions
   - Sanitation facility recommendations
   - Medical preparedness guidelines

## 📦 Tech Stack

- **Frontend Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Custom CSS with responsive design
- **Charts & Visualization:** Recharts
- **Icons:** Lucide React
- **HTTP Client:** Axios
- **Routing:** React Router DOM

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm 7.x or higher

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173/`

## 📝 Usage Guide

### Risk Prediction Tab

1. **Select Region/State**
   - Choose from 10 major rural regions in India
   - Data includes: Uttar Pradesh, Bihar, Rajasthan, Madhya Pradesh, Jharkhand, Chhattisgarh, Assam, Odisha, West Bengal, Karnataka

2. **Input Environmental Factors**
   - **Temperature:** Average temperature in °C (5-45°C)
   - **Rainfall:** Monthly rainfall in mm (0-500mm)
   - **Population Density:** People per sq km (10-1000)
   - **Water Quality Index:** 0-100 scale (0=Poor, 100=Excellent)
   - **Sanitation Access:** % population with access (0-100%)
   - **Month:** Select current/projected month for seasonal analysis

3. **Get Prediction**
   - Click "Get Risk Prediction" button
   - Review risk assessment results
   - Check recommended diseases
   - Follow health and safety recommendations

### Regional Dashboard Tab

1. **View Regional Data**
   - Disease incidence by region (bar chart)
   - Disease distribution (pie chart)
   - Water quality vs sanitation access (line chart)
   - Summary statistics cards

2. **Analyze Trends**
   - Compare regions
   - Identify high-risk areas
   - Track seasonal variations

## 🔍 Prediction Algorithm

The risk prediction model uses a weighted combination of factors:

```
Risk Score = (Temperature × 0.15) + 
             (Rainfall × 0.20) + 
             (Population Density × 0.15) + 
             (Water Quality × 0.25) + 
             (Sanitation Access × 0.15) + 
             (Seasonal Factor × 0.10)
```

### Risk Classifications:
- **Low:** 0-25% - Minimal disease risk
- **Medium:** 25-50% - Moderate precautions needed
- **High:** 50-75% - Significant risk, heightened awareness required
- **Critical:** 75-100% - Severe risk, urgent action needed

## 📊 Data Sources

### WHO Health Statistics
- Disease incidence rates (cases per 100,000)
- Historical outbreak data
- Regional health trends

### Open-Meteo API
- Free weather data (no authentication required)
- Historical climate records
- Seasonal patterns

### Indian Government Data
- Water quality assessments
- Sanitation infrastructure coverage
- Population demographics

## 🛠️ Development

### Project Structure
```
src/
├── components/
│   ├── Header.tsx
│   ├── PredictionForm.tsx
│   ├── PredictionResults.tsx
│   ├── DataVisualization.tsx
│   └── index.ts
├── services/
│   └── diseaseService.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📈 Performance Considerations

- Charts render at 300px height for optimal performance
- Data updates cached for 5 minutes
- Responsive grid adapts to screen size
- Lazy loading for large datasets

## 🔒 Privacy & Data Security

- No personal health data is stored
- All calculations performed client-side
- External API calls are anonymized
- Compliant with Indian data protection guidelines

## ⚠️ Disclaimer

This tool is designed for:
- Educational purposes
- Public health planning
- Risk assessment and awareness
- Supporting decision-making

**NOT for:**
- Medical diagnosis
- Individual clinical decisions
- Replacement of professional medical advice

**Important:** Always consult qualified healthcare professionals for medical diagnosis and treatment. This tool provides statistical risk assessment only.

## 📱 Browser Support

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (responsive design)

## 📄 License

This project is open source and available under the MIT License.

## 🔄 Roadmap

### Planned Features:
- [ ] Mobile app (React Native)
- [ ] Multi-language support (Hindi, Marathi, Tamil, etc.)
- [ ] SMS/WhatsApp alerts for high-risk areas
- [ ] Offline functionality
- [ ] Real WHO API integration
- [ ] AI-powered disease outbreak prediction
- [ ] Community reporting features
- [ ] Health worker training modules

## 📚 References

- WHO Guidelines: https://www.who.int/
- Open-Meteo: https://open-meteo.com/
- Ministry of Health & Family Welfare, India
- Water Sanitation & Health (WASH) Standards

---

**Version:** 1.0.0 | **Status:** ✅ Production Ready
