import React from 'react';
import WeatherWidget from './WeatherWidget';
import AIPrediction from './AIPrediction';

const FeatureTest = () => {
  const testLocation = { lat: 28.6139, lng: 77.2090 };
  const testPrediction = {
    predictedSeverity: 'high',
    confidence: 92,
    score: 15,
    factors: ['Type: flood', 'High population impact', 'Weather conditions']
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">Feature Test</h2>
      <WeatherWidget location={testLocation} />
      <AIPrediction prediction={testPrediction} />
    </div>
  );
};

export default FeatureTest;