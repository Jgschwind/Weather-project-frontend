import type { ForecastData } from '../types/weather';

interface ForecastProps {
  forecast: ForecastData;
}

export const Forecast = ({ forecast }: ForecastProps) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">5-Day Forecast</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {forecast.forecast.map((day, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 text-center hover:shadow-md transition-shadow"
          >
            <p className="text-sm font-semibold text-gray-600 mb-2">
              {new Date(day.date).toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
              })}
            </p>
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
              className="w-16 h-16 mx-auto"
            />
            <p className="text-2xl font-bold text-gray-800 mb-1">
              {Math.round(day.temperature)}°C
            </p>
            <p className="text-sm text-gray-600 mb-2">{day.description}</p>
            <div className="text-xs text-gray-500 space-y-1">
              <p>💧 {day.humidity}%</p>
              <p>💨 {day.windSpeed} m/s</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
