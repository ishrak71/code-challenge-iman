// packages
import axios from 'axios'
import Cookies from 'js-cookie'

// local
import { ROUTES, COOKIE_KEYS } from '@/constants'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = Cookies.get(COOKIE_KEYS.ACCESS_TOKEN)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove(COOKIE_KEYS.ACCESS_TOKEN)
      window.location.href = ROUTES.LOGIN
    }
    return Promise.reject(error)
  },
)

export default api
