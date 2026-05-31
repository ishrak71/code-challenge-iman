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
} as const
