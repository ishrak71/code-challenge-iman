/**
 * weatherService
 *
 * HTTP client for the Open-Meteo free APIs (no API key required).
 *
 * @method searchCities  GET /geocoding → GeocodingResponse
 * @method getWeather    GET /forecast  → WeatherResponse
 */

// local
import { ENDPOINTS } from '@/constants'

// same folder
import type { GeocodingResponse, WeatherResponse } from '../types'

export const weatherService = {
  async searchCities(query: string): Promise<GeocodingResponse> {
    const url = new URL(ENDPOINTS.EXTERNAL.GEOCODING)
    url.searchParams.set('name', query)
    url.searchParams.set('count', '5')
    url.searchParams.set('language', 'en')
    url.searchParams.set('format', 'json')

    const res = await fetch(url.toString())
    if (!res.ok) throw new Error('City search failed')
    return res.json() as Promise<GeocodingResponse>
  },

  async getWeather(lat: number, lon: number): Promise<WeatherResponse> {
    const url = new URL(ENDPOINTS.EXTERNAL.WEATHER)
    url.searchParams.set('latitude', String(lat))
    url.searchParams.set('longitude', String(lon))
    url.searchParams.set(
      'current',
      'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m',
    )

    const res = await fetch(url.toString())
    if (!res.ok) throw new Error('Weather fetch failed')
    return res.json() as Promise<WeatherResponse>
  },
}
