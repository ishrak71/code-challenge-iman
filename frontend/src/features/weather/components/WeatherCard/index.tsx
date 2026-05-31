/**
 * WeatherCard
 *
 * Glass card displaying current weather conditions for a selected city.
 * Shows temperature, feels-like, humidity, and wind speed.
 *
 * @props city     The city whose weather is displayed
 * @props weather  Current weather data from Open-Meteo
 */

// packages
import type { FC } from 'react'
import { Skeleton } from 'antd'

// same folder
import type { City, WeatherResponse } from '../../types'
import { getWmo } from '../../types'
import {
  Card,
  CityName,
  CityRegion,
  WeatherEmoji,
  Description,
  Temperature,
  FeelsLike,
  Divider,
  StatsGrid,
  Stat,
  StatLabel,
  StatValue,
  SkeletonWrap,
} from './styled'

type Props = {
  city: City
  weather: WeatherResponse | undefined
  isLoading: boolean
}

const WeatherCard: FC<Props> = ({ city, weather, isLoading }) => {
  if (isLoading) {
    return (
      <SkeletonWrap>
        <Skeleton active paragraph={{ rows: 5 }} />
      </SkeletonWrap>
    )
  }

  if (!weather) return null

  const { current } = weather
  const { emoji, description } = getWmo(current.weather_code)
  const region = [city.admin1, city.country].filter(Boolean).join(', ')

  return (
    <Card>
      <CityName>{city.name}</CityName>
      <CityRegion>{region}</CityRegion>

      <WeatherEmoji>{emoji}</WeatherEmoji>
      <Description>{description}</Description>

      <Temperature>
        {Math.round(current.temperature_2m)}<span>°C</span>
      </Temperature>
      <FeelsLike>Feels like {Math.round(current.apparent_temperature)}°C</FeelsLike>

      <Divider />

      <StatsGrid>
        <Stat>
          <StatLabel>Humidity</StatLabel>
          <StatValue>{current.relative_humidity_2m}%</StatValue>
        </Stat>
        <Stat>
          <StatLabel>Wind speed</StatLabel>
          <StatValue>{Math.round(current.wind_speed_10m)} km/h</StatValue>
        </Stat>
      </StatsGrid>
    </Card>
  )
}

export default WeatherCard
