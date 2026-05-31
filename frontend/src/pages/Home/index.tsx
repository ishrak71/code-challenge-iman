/**
 * HomePage
 *
 * Main page for authenticated users. Lets the user search for a city and
 * displays the current weather for the selected location. The last selected
 * city is persisted to localStorage so it survives page reloads.
 *
 * @props - none
 */

// packages
import type { FC } from 'react'
import { Alert } from 'antd'

// local
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useWeatherStore } from '@/store/weather.store'
import CitySearch from '@/features/weather/components/CitySearch'
import WeatherCard from '@/features/weather/components/WeatherCard'
import { useWeather } from '@/features/weather/hooks/useWeather'

// same folder
import { PageWrapper, Content, Greeting, Subtitle, EmptyState } from './styled'

const HomePage: FC = () => {
  const { user } = useAuth()
  const selectedCity = useWeatherStore((s) => s.selectedCity)
  const setSelectedCity = useWeatherStore((s) => s.setSelectedCity)
  const { data: weather, isLoading, error } = useWeather(selectedCity)

  return (
    <PageWrapper>
      <Content>
        <Greeting>Hello, {user?.name}</Greeting>
        <Subtitle>Search for a city to see the current weather</Subtitle>

        <CitySearch
          onSelect={setSelectedCity}
          initialLabel={selectedCity ? [selectedCity.name, selectedCity.admin1, selectedCity.country].filter(Boolean).join(', ') : ''}
        />

        {error && (
          <Alert
            type="error"
            message="Failed to fetch weather. Please try again."
            style={{ marginTop: 24, width: '100%', borderRadius: 12 }}
            showIcon
          />
        )}

        {!selectedCity && !error && (
          <EmptyState>
            Enter a city name above to get started
          </EmptyState>
        )}

        <WeatherCard
          city={selectedCity!}
          weather={weather}
          isLoading={!!selectedCity && isLoading}
        />
      </Content>
    </PageWrapper>
  )
}

export default HomePage
