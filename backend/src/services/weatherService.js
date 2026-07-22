const axios = require('axios');

class WeatherService {
  static async getWeatherData(lat, lng) {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=demo_key&units=metric`
      );
      
      return {
        temperature: response.data.main.temp,
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind.speed,
        description: response.data.weather[0].description,
        alerts: this.generateWeatherAlerts(response.data)
      };
    } catch (error) {
      return this.getMockWeatherData();
    }
  }
  
  static getMockWeatherData() {
    return {
      temperature: 28 + Math.random() * 10,
      humidity: 60 + Math.random() * 30,
      windSpeed: 5 + Math.random() * 15,
      description: 'partly cloudy',
      alerts: []
    };
  }
  
  static generateWeatherAlerts(weatherData) {
    const alerts = [];
    if (weatherData.main.temp > 40) alerts.push('Extreme heat warning');
    if (weatherData.wind.speed > 15) alerts.push('High wind alert');
    if (weatherData.main.humidity > 90) alerts.push('High humidity - flood risk');
    return alerts;
  }
}

module.exports = WeatherService;