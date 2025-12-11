# Weather Project Frontend

Frontend repository for personalized weather dashboard built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- 🌤️ View current weather for any city
- 📅 5-day weather forecast with detailed information
- 🏠 Set and manage default city
- 📱 Responsive design for mobile, tablet, and desktop
- ⚡ Fast loading with Vite
- 🎨 Modern UI with Tailwind CSS
- 🔄 Loading states and error handling

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Weather API** - Backend API for weather data

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Running Weather API backend server

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Jgschwind/Weather-project-frontend.git
cd Weather-project-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and set your API base URL:
```
VITE_API_BASE_URL=http://localhost:8080/api
```

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## API Endpoints

The frontend consumes the following API endpoints:

- `GET /weather/{city}` - Get current weather for a city
- `GET /forecast/{city}` - Get 5-day forecast for a city
- `GET /weather/default` - Get default city
- `PUT /weather/default` - Set default city

## Project Structure

```
src/
├── components/          # React components
│   ├── SearchBar.tsx   # City search component
│   ├── CurrentWeather.tsx  # Current weather display
│   ├── Forecast.tsx    # Forecast display
│   ├── LoadingSpinner.tsx  # Loading indicator
│   └── ErrorMessage.tsx    # Error display
├── services/           # API services
│   └── weatherService.ts   # Weather API calls
├── types/              # TypeScript type definitions
│   └── weather.ts      # Weather data types
├── App.tsx            # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles (Tailwind)
```

## Code Quality

Lint the code:
```bash
npm run lint
```

## License

This project is part of a weather dashboard application.
