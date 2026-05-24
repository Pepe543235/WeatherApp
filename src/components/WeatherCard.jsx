export default function WeatherCard({ weather }) {
  if (!weather) return null

  const { current, location } = weather

  // Determine weather icon emoji based on condition
  const getWeatherEmoji = (condition) => {
    const conditionLower = condition.toLowerCase()
    
    if (conditionLower.includes('sunny') || conditionLower.includes('clear')) return '☀️'
    if (conditionLower.includes('cloud')) return '☁️'
    if (conditionLower.includes('rain')) return '🌧️'
    if (conditionLower.includes('snow')) return '❄️'
    if (conditionLower.includes('thunder') || conditionLower.includes('storm')) return '⛈️'
    if (conditionLower.includes('mist') || conditionLower.includes('fog')) return '🌫️'
    
    return '🌤️'
  }

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{location.name}, {location.country}</h2>
        <p className="weather-time">
          {new Date(location.localtime).toLocaleDateString('en-US', { 
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </p>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <div className="emoji-large">
            {getWeatherEmoji(current.condition.text)}
          </div>
          <div className="temp-info">
            <p className="temperature">{current.temp_c}°C</p>
            <p className="condition">{current.condition.text}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
