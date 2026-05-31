/**
 * useWeather
 *
 * TanStack Query that fetches current weather from Open-Meteo for the
 * given city. Auto-refreshes every 10 minutes. Disabled when no city
 * is selected.
 */

// packages
import { useQuery } from '@tanstack/react-query'

// same folder
import { weatherService } from '../services/weather.service'
import type { City } from '../types'

export const useWeather = (city: City | null) => {
  return useQuery({
    queryKey: ['weather', city?.latitude, city?.longitude],
    queryFn: () => weatherService.getWeather(city!.latitude, city!.longitude),
    enabled: city !== null,
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 10,
  })
}
