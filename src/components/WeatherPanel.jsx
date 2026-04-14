const ICONS = {
  'Clear': '☀️',
  'Partly Cloudy': '⛅',
  'Cloudy': '☁️',
  'Overcast': '☁️',
  'Humid / Overcast': '🌫️',
  'Rainy': '🌧️',
  'Windy / Cold': '💨',
  'Hot / Sunny': '🌞',
  'Snowy': '❄️',
};

export default function WeatherPanel({ weather }) {
  const icon = ICONS[weather.condition] || '🌡️';
  return (
    <div className="weather-panel">
      <div className="weather-icon">{icon}</div>
      <div className="weather-temp">{weather.tempF}°F</div>
      <div className="weather-cond">{weather.condition}</div>
      <div className="weather-wind">Wind: {weather.windMph} mph</div>
    </div>
  );
}
