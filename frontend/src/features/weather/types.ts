export type City = {
  id: number
  name: string
  latitude: number
  longitude: number
  country: string
  country_code: string
  admin1?: string
}

export type GeocodingResponse = {
  results?: City[]
}

export type CurrentWeather = {
  time: string
  temperature_2m: number
  apparent_temperature: number
  relative_humidity_2m: number
  weather_code: number
  wind_speed_10m: number
}

export type WeatherResponse = {
  latitude: number
  longitude: number
  current: CurrentWeather
}

export type WmoEntry = {
  description: string
  emoji: string
}

export const WMO_CODES: Record<number, WmoEntry> = {
  0:  { description: 'Clear sky',              emoji: '☀️'  },
  1:  { description: 'Mainly clear',           emoji: '🌤️' },
  2:  { description: 'Partly cloudy',          emoji: '⛅'  },
  3:  { description: 'Overcast',               emoji: '☁️'  },
  45: { description: 'Foggy',                  emoji: '🌫️' },
  48: { description: 'Icy fog',                emoji: '🌫️' },
  51: { description: 'Light drizzle',          emoji: '🌦️' },
  53: { description: 'Drizzle',                emoji: '🌦️' },
  55: { description: 'Heavy drizzle',          emoji: '🌧️' },
  61: { description: 'Light rain',             emoji: '🌧️' },
  63: { description: 'Rain',                   emoji: '🌧️' },
  65: { description: 'Heavy rain',             emoji: '🌧️' },
  71: { description: 'Light snow',             emoji: '🌨️' },
  73: { description: 'Snow',                   emoji: '❄️'  },
  75: { description: 'Heavy snow',             emoji: '❄️'  },
  77: { description: 'Snow grains',            emoji: '❄️'  },
  80: { description: 'Light showers',          emoji: '🌦️' },
  81: { description: 'Showers',                emoji: '🌧️' },
  82: { description: 'Heavy showers',          emoji: '⛈️'  },
  85: { description: 'Snow showers',           emoji: '🌨️' },
  86: { description: 'Heavy snow showers',     emoji: '🌨️' },
  95: { description: 'Thunderstorm',           emoji: '⛈️'  },
  96: { description: 'Thunderstorm with hail', emoji: '⛈️'  },
  99: { description: 'Severe thunderstorm',    emoji: '⛈️'  },
}

export const getWmo = (code: number): WmoEntry =>
  WMO_CODES[code] ?? { description: 'Unknown', emoji: '🌡️' }
