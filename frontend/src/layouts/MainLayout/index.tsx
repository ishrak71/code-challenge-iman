/**
 * MainLayout
 *
 * Shared layout wrapper for authenticated pages. Renders a sticky glass nav bar
 * with the app name and a logout button, then an Outlet for page content.
 *
 * @props - none
 */

// packages
import type { FC } from 'react'
import { Outlet } from 'react-router-dom'
import { Button } from 'antd'
import { LogoutOutlined } from '@ant-design/icons'

// local
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useWeatherStore } from '@/store/weather.store'
import { useWeather } from '@/features/weather/hooks/useWeather'
import { getWmo } from '@/features/weather/types'
import { COLORS } from '@/constants'

// same folder
import { Nav, Logo, UserRow, UserName } from './styled'

const MainLayout: FC = () => {
  const { user, logout } = useAuth()
  const selectedCity = useWeatherStore((s) => s.selectedCity)
  const { data: weather } = useWeather(selectedCity)

  const icon  = weather ? getWmo(weather.current.weather_code).emoji : '⛅'
  const label = selectedCity ? selectedCity.name : 'Weather'

  return (
    <>
      <Nav>
        <Logo>{icon} {label}</Logo>
        <UserRow>
          <UserName>{user?.email}</UserName>
          <Button
            size="small"
            icon={<LogoutOutlined />}
            onClick={logout}
            style={{
              background: COLORS.glass.bg,
              border: `1px solid ${COLORS.glass.borderInput}`,
              color: COLORS.text.subtitle,
              borderRadius: 8,
            }}
          >
            Logout
          </Button>
        </UserRow>
      </Nav>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default MainLayout
