// packages
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// local
import type { City } from '@/features/weather/types'

type WeatherState = {
  selectedCity: City | null
  setSelectedCity: (city: City | null) => void
}

export const useWeatherStore = create<WeatherState>()(
  persist(
    (set) => ({
      selectedCity: null,
      setSelectedCity: (city) => set({ selectedCity: city }),
    }),
    { name: 'selected_city' },
  ),
)
