import { useState } from 'react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  onSetDefault: (city: string) => void;
  currentCity: string;
}

export const SearchBar = ({ onSearch, onSetDefault, currentCity }: SearchBarProps) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedCity = city.trim();
    if (trimmedCity && trimmedCity.length >= 2) {
      onSearch(trimmedCity);
    }
  };

  const handleSetDefault = () => {
    if (currentCity) {
      onSetDefault(currentCity);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6">
      <form onSubmit={handleSubmit} className="flex gap-4 mb-4">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Search
        </button>
      </form>
      {currentCity && (
        <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
          <span className="text-sm text-gray-600">
            Viewing: <strong className="text-gray-900">{currentCity}</strong>
          </span>
          <button
            onClick={handleSetDefault}
            className="px-4 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            Set as Default
          </button>
        </div>
      )}
    </div>
  );
};
