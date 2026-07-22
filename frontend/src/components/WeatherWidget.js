import React, { useState, useEffect } from 'react';
import { FiCloud, FiSun, FiCloudRain, FiWind, FiDroplet, FiThermometer } from 'react-icons/fi';

const WeatherWidget = ({ location }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (location) {
      fetchWeather();
    }
  }, [location]);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const mockWeather = {
        temperature: Math.round(25 + Math.random() * 15),
        humidity: Math.round(60 + Math.random() * 30),
        windSpeed: Math.round(5 + Math.random() * 15),
        description: ['sunny', 'cloudy', 'rainy'][Math.floor(Math.random() * 3)],
        alerts: Math.random() > 0.7 ? ['High wind warning'] : []
      };
      
      setTimeout(() => {
        setWeather(mockWeather);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Weather fetch error:', error);
      setLoading(false);
    }
  };

  const getWeatherIcon = (description) => {
    switch (description) {
      case 'sunny': return <FiSun className="text-yellow-500" />;
      case 'rainy': return <FiCloudRain className="text-blue-500" />;
      default: return <FiCloud className="text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-blue-200 rounded w-3/4 mb-2"></div>
          <div className="h-6 bg-blue-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-blue-800 flex items-center">
          {getWeatherIcon(weather.description)}
          <span className="ml-2">Weather Conditions</span>
        </h3>
        <button 
          onClick={fetchWeather}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          Refresh
        </button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
        <div className="bg-white rounded-lg p-3 text-center">
          <FiThermometer className="mx-auto text-red-500 mb-1" />
          <p className="text-2xl font-bold text-gray-800">{weather.temperature}°C</p>
          <p className="text-xs text-gray-600">Temperature</p>
        </div>
        
        <div className="bg-white rounded-lg p-3 text-center">
          <FiDroplet className="mx-auto text-blue-500 mb-1" />
          <p className="text-2xl font-bold text-gray-800">{weather.humidity}%</p>
          <p className="text-xs text-gray-600">Humidity</p>
        </div>
        
        <div className="bg-white rounded-lg p-3 text-center">
          <FiWind className="mx-auto text-gray-500 mb-1" />
          <p className="text-2xl font-bold text-gray-800">{weather.windSpeed}</p>
          <p className="text-xs text-gray-600">Wind (km/h)</p>
        </div>
        
        <div className="bg-white rounded-lg p-3 text-center">
          {getWeatherIcon(weather.description)}
          <p className="text-sm font-semibold text-gray-800 capitalize mt-1">{weather.description}</p>
          <p className="text-xs text-gray-600">Condition</p>
        </div>
      </div>
      
      {weather.alerts && weather.alerts.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <h4 className="text-red-800 font-semibold mb-2 flex items-center">
            ⚠️ Weather Alerts
          </h4>
          {weather.alerts.map((alert, index) => (
            <p key={index} className="text-red-700 text-sm">{alert}</p>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;