import type { WeatherData } from '../types/weather';

interface CurrentWeatherProps {
  weather: WeatherData;
}

export const CurrentWeather = ({ weather }: CurrentWeatherProps) => {
  return (
    <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-lg rounded-lg p-8 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">{weather.city}</h2>
          <p className="text-lg mb-1">{weather.description}</p>
          <p className="text-sm opacity-90">{new Date(weather.date).toLocaleDateString()}</p>
        </div>
        <div className="text-center">
          <img 
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.description}
            className="w-24 h-24"
          />
          <p className="text-5xl font-bold">{Math.round(weather.temperature)}°C</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-blue-300">
        <div className="flex items-center">
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
          </svg>
          <div>
            <p className="text-sm opacity-90">Humidity</p>
            <p className="text-lg font-semibold">{weather.humidity}%</p>
          </div>
        </div>
        <div className="flex items-center">
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
          <div>
            <p className="text-sm opacity-90">Wind Speed</p>
            <p className="text-lg font-semibold">{weather.windSpeed} m/s</p>
          </div>
        </div>
      </div>
    </div>
  );
};
