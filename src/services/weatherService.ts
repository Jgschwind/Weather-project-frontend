import type { WeatherData, ForecastData, DefaultCityData } from '../types/weather';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export class ApiError extends Error {
  status: number;
  
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Failed to parse server response');
    throw new ApiError(response.status, errorText || `HTTP error ${response.status}`);
  }
  return response.json();
}

export const weatherService = {
  /**
   * Get current weather for a specific city
   */
  async getWeather(city: string): Promise<WeatherData> {
    const response = await fetch(`${API_BASE_URL}/weather/${encodeURIComponent(city)}`);
    return handleResponse<WeatherData>(response);
  },

  /**
   * Get weather forecast for a specific city
   */
  async getForecast(city: string): Promise<ForecastData> {
    const response = await fetch(`${API_BASE_URL}/forecast/${encodeURIComponent(city)}`);
    return handleResponse<ForecastData>(response);
  },

  /**
   * Get the default city
   */
  async getDefaultCity(): Promise<DefaultCityData> {
    const response = await fetch(`${API_BASE_URL}/weather/default`);
    return handleResponse<DefaultCityData>(response);
  },

  /**
   * Set a new default city
   */
  async setDefaultCity(city: string): Promise<DefaultCityData> {
    const response = await fetch(`${API_BASE_URL}/weather/default`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ city }),
    });
    return handleResponse<DefaultCityData>(response);
  },
};
