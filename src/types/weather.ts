export interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
  date: string;
}

export interface ForecastDay {
  date: string;
  temperature: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

export interface ForecastData {
  city: string;
  forecast: ForecastDay[];
}

export interface DefaultCityData {
  city: string;
}
