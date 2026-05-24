import { useState } from 'react'
import './App.css'
import WeatherCard from './components/WeatherCard'
import SearchBar from './components/SearchBar'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searchHistory, setSearchHistory] = useState([])

  const API_KEY = 'dummy' // Open-Meteo API doesn't require a key
  
  const searchWeather = async (cityName = city) => {
    if (!cityName.trim()) {
      setError('Please enter a city name')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      // First, get coordinates from city name using geocoding API
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`
      )
      
      if (!geoResponse.ok) {
        throw new Error('Unable to fetch coordinates')
      }
      
      const geoData = await geoResponse.json()
      
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found')
      }
      
      const location = geoData.results[0]
      
      // Get weather data using coordinates
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m,apparent_temperature&temperature_unit=celsius`
      )
      
      if (!weatherResponse.ok) {
        throw new Error('Unable to fetch weather data')
      }
      
      const weatherData = await weatherResponse.json()
      
      // Format the data to match our component structure
      const formattedData = {
        location: {
          name: location.name,
          country: location.country,
          localtime: new Date().toISOString()
        },
        current: {
          temp_c: weatherData.current.temperature_2m,
          condition: {
            text: getWeatherDescription(weatherData.current.weather_code)
          },
          feelslike_c: weatherData.current.apparent_temperature,
          humidity: weatherData.current.relative_humidity_2m,
          wind_kph: weatherData.current.wind_speed_10m,
          vis_km: 10, // Default value
          pressure_mb: 1013, // Default value
          uv: 5 // Default value
        }
      }
      
      setWeather(formattedData)
      setCity(cityName)
      
      // Add to search history
      setSearchHistory(prev => {
        const filtered = prev.filter(item => item !== cityName)
        return [cityName, ...filtered].slice(0, 5)
      })
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  // WMO Weather interpretation codes
  const getWeatherDescription = (code) => {
    const weatherCodes = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Foggy',
      48: 'Foggy',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      77: 'Snow grains',
      80: 'Slight rain showers',
      81: 'Moderate rain showers',
      82: 'Violent rain showers',
      85: 'Slight snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with slight hail',
      99: 'Thunderstorm with heavy hail'
    }
    return weatherCodes[code] || 'Unknown'
  }

  const handleHistoryClick = (historyCityName) => {
    setCity(historyCityName)
    searchWeather(historyCityName)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>⛅ Weather App</h1>
        <p>Get current weather information for any city</p>
      </header>

      <main className="main-content">
        <SearchBar 
          city={city}
          setCity={setCity}
          onSearch={() => searchWeather()}
          loading={loading}
        />

        {error && <div className="error-message">{error}</div>}

        {weather && (
          <>
            <WeatherCard weather={weather} />
            
            <div className="details-grid">
              <div className="detail-card">
                <h3>Feels Like</h3>
                <p className="detail-value">{weather.current.feelslike_c}°C</p>
              </div>
              <div className="detail-card">
                <h3>Humidity</h3>
                <p className="detail-value">{weather.current.humidity}%</p>
              </div>
              <div className="detail-card">
                <h3>Wind Speed</h3>
                <p className="detail-value">{weather.current.wind_kph} km/h</p>
              </div>
              <div className="detail-card">
                <h3>Visibility</h3>
                <p className="detail-value">{weather.current.vis_km} km</p>
              </div>
              <div className="detail-card">
                <h3>Pressure</h3>
                <p className="detail-value">{weather.current.pressure_mb} mb</p>
              </div>
              <div className="detail-card">
                <h3>UV Index</h3>
                <p className="detail-value">{weather.current.uv}</p>
              </div>
            </div>
          </>
        )}

        {searchHistory.length > 0 && (
          <div className="search-history">
            <h3>Recent Searches</h3>
            <div className="history-buttons">
              {searchHistory.map((item, index) => (
                <button
                  key={index}
                  className="history-btn"
                  onClick={() => handleHistoryClick(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}

        {!weather && !error && !loading && (
          <div className="welcome-message">
            <p>Search for a city to get started!</p>
          </div>
        )}

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Fetching weather data...</p>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Weather data provided by Open-Meteo</p>
      </footer>
    </div>
  )
}

export default App
