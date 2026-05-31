export const ENDPOINTS = {
  AUTH: {
    LOGIN:  '/auth/login',
    ME:     '/auth/me',
    LOGOUT: '/auth/logout',
  },
  USERS: {
    BASE:  '/users',
    BY_ID: (id: string) => `/users/${id}`,
  },
  EXTERNAL: {
    GEOCODING: 'https://geocoding-api.open-meteo.com/v1/search',
    WEATHER:   'https://api.open-meteo.com/v1/forecast',
  },
} as const
