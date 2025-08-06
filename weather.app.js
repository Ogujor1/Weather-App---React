import React, { useState, useEffect } from "react";

function WeatherApp() {
  const [cityQuery, setCityQuery] = useState('');
  const [cityToFetch, setCityToFetch] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Do nothing if there's no city to fetch
    if (cityToFetch === '') {
      return;
    }

    const YOUR_API_KEY = '27b69260a0074185106a09c990c088be';

    const fetchWeather = async () => {
      setIsLoading(true);
      setError(null); // Clear previous errors
      setWeatherData(null); // Clear previous data

      try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityToFetch}&appid=${YOUR_API_KEY}&units=metric`);
        const data = await response.json();

        if (data.cod === "404") {
          setError('City not found. Please try again.');
        } else {
          setWeatherData(data); // Store the entire data object
        }
      } catch (err) {
        setError('Failed to fetch weather data.');
      }
      setIsLoading(false);
    };

    fetchWeather();
  }, [cityToFetch]);

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent page reload
    if (cityQuery) {
      setCityToFetch(cityQuery);
    }
  };

  return (
    <div className="weather-app">
      <h1>Weather App</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={cityQuery}
          onChange={e => setCityQuery(e.target.value)}
          placeholder="Enter city name"
        />
        <button type="submit">Get Weather</button>
      </form>

      <div className="weather-display">
        {isLoading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
        {weatherData && !error && (
          <div>
            <h2>{weatherData.name}</h2>
            <h1>{Math.round(weatherData.main.temp)}°C</h1>
            <p>{weatherData.weather[0].description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default WeatherApp;