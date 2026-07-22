import React from 'react';
import { FiCpu, FiTrendingUp, FiAlertTriangle } from 'react-icons/fi';

const AIPrediction = ({ prediction }) => {
  if (!prediction) return null;

  const getSeverityColor = (severity) => {
    const colors = {
      low: 'bg-green-50 border-green-200 text-green-800',
      medium: 'bg-yellow-50 border-yellow-200 text-yellow-800',
      high: 'bg-orange-50 border-orange-200 text-orange-800',
      critical: 'bg-red-50 border-red-200 text-red-800'
    };
    return colors[severity] || colors.medium;
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4">
      <div className="flex items-center mb-3">
        <FiCpu className="text-purple-600 mr-2" size={20} />
        <h3 className="text-lg font-semibold text-purple-800">AI Severity Analysis</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className={`rounded-lg p-3 border ${getSeverityColor(prediction.predictedSeverity)}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Predicted Severity</p>
              <p className="text-2xl font-bold capitalize">{prediction.predictedSeverity}</p>
            </div>
            <FiAlertTriangle size={24} />
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Confidence</p>
              <p className={`text-2xl font-bold ${getConfidenceColor(prediction.confidence)}`}>
                {prediction.confidence}%
              </p>
            </div>
            <FiTrendingUp size={24} className={getConfidenceColor(prediction.confidence)} />
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Risk Score</p>
              <p className="text-2xl font-bold text-gray-800">{prediction.score}/20</p>
            </div>
            <div className="text-gray-400">📊</div>
          </div>
        </div>
      </div>
      
      {prediction.factors && prediction.factors.length > 0 && (
        <div className="bg-white rounded-lg p-3 border border-gray-200">
          <h4 className="font-semibold text-gray-800 mb-2">Analysis Factors:</h4>
          <div className="flex flex-wrap gap-2">
            {prediction.factors.map((factor, index) => (
              <span 
                key={index}
                className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
              >
                {factor}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIPrediction;