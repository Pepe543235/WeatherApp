# ⛅ Weather App

A modern, responsive weather application built with React and Vite. Get real-time weather information for any city in the world.

## Features

- **City Search**: Search for weather information by city name
- **Real-time Weather Data**: Get current temperature, weather conditions, and more
- **Detailed Weather Info**: 
  - Current temperature
  - Feels like temperature
  - Humidity percentage
  - Wind speed
  - Visibility distance
  - Atmospheric pressure
  - UV index
- **Search History**: Keep track of recently searched cities
- **Responsive Design**: Beautiful UI that works on desktop, tablet, and mobile devices
- **Modern Gradient UI**: Eye-catching purple gradient background with clean card-based layout

## Technologies Used

- **React** - UI library for building components
- **Vite** - Fast build tool and development server
- **Open-Meteo API** - Free weather API (no authentication required)
- **CSS3** - Modern styling with grid and flexbox layouts

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download the project
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── App.jsx           # Main application component
├── App.css           # App styles
├── index.css         # Global styles
├── main.jsx          # Entry point
└── components/
    ├── SearchBar.jsx    # Search input component
    └── WeatherCard.jsx  # Weather display component
```

## How It Works

1. **Search**: Enter a city name in the search box and click "Search"
2. **Geocoding**: The app uses Open-Meteo's geocoding API to convert the city name to coordinates
3. **Weather Data**: Using the coordinates, the app fetches real-time weather data
4. **Display**: Weather information is formatted and displayed in an easy-to-read card layout
5. **History**: Recently searched cities are saved and can be clicked to search again

## API

This project uses the [Open-Meteo API](https://open-meteo.com/) - a free weather API with:
- No authentication required
- No API keys needed
- Unlimited free requests
- Accurate weather data from multiple sources

## Features to Add

- Weather forecast for next 7 days
- Multiple city comparison
- Temperature unit toggle (Celsius/Fahrenheit)
- Weather alerts
- Map view with weather overlay
- Dark mode toggle

## License

This project is open source and available for personal and educational use.

## Author

Created as a small React learning project.
