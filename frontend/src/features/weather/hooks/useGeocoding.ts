/**
 * useGeocoding
 *
 * Debounced TanStack Query that searches cities via the Open-Meteo
 * geocoding API. The query fires only when the input is ≥ 2 characters.
 * Results are cached for 1 hour since coordinates never change.
 */

// packages
import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

// same folder
import { weatherService } from '../services/weather.service'

export const useGeocoding = (query: string) => {
  const [debounced, setDebounced] = useState(query)

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 400)
    return () => clearTimeout(t)
  }, [query])

  return useQuery({
    queryKey: ['geocoding', debounced],
    queryFn: () => weatherService.searchCities(debounced),
    enabled: debounced.trim().length >= 2,
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 24,
  })
}
