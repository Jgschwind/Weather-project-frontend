import { useState, useEffect, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { Forecast } from './components/Forecast';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { Toast } from './components/Toast';
import { weatherService, ApiError } from './services/weatherService';
import type { WeatherData, ForecastData } from './types/weather';

function App() {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentCity, setCurrentCity] = useState<string>('');
  const [defaultCity, setDefaultCity] = useState<string>('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const loadWeatherData = useCallback(async (city: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const [weatherData, forecastData] = await Promise.all([
        weatherService.getWeather(city),
        weatherService.getForecast(city),
      ]);
      
      setCurrentWeather(weatherData);
      setForecast(forecastData);
      setCurrentCity(city);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(`Failed to load weather data: ${err.message}`);
      } else {
        setError('Failed to load weather data. Please try again.');
      }
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadDefaultCity = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await weatherService.getDefaultCity();
      setDefaultCity(data.city);
      await loadWeatherData(data.city);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(`Failed to load default city: ${err.message}`);
      } else {
        setError('Failed to load default city. Please search for a city.');
      }
    } finally {
      setLoading(false);
    }
  }, [loadWeatherData]);

  // Load default city on mount
  useEffect(() => {
    loadDefaultCity();
  }, [loadDefaultCity]);

  const handleSearch = (city: string) => {
    loadWeatherData(city);
  };

  const handleSetDefault = async (city: string) => {
    try {
      await weatherService.setDefaultCity(city);
      setDefaultCity(city);
      setToast({ message: `${city} has been set as your default city!`, type: 'success' });
    } catch (err) {
      if (err instanceof ApiError) {
        setToast({ message: `Failed to set default city: ${err.message}`, type: 'error' });
      } else {
        setToast({ message: 'Failed to set default city. Please try again.', type: 'error' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Weather Dashboard
          </h1>
          <p className="text-gray-600">
            {defaultCity && (
              <span>Default city: <strong>{defaultCity}</strong></span>
            )}
          </p>
        </header>

        <SearchBar 
          onSearch={handleSearch} 
          onSetDefault={handleSetDefault}
          currentCity={currentCity}
        />

        {error && (
          <div className="mb-6">
            <ErrorMessage message={error} />
          </div>
        )}

        {loading && <LoadingSpinner />}

        {!loading && currentWeather && (
          <CurrentWeather weather={currentWeather} />
        )}

        {!loading && forecast && (
          <Forecast forecast={forecast} />
        )}

        {!loading && !currentWeather && !error && (
          <div className="text-center text-gray-600 mt-8">
            <p className="text-xl">Search for a city to see the weather forecast</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
