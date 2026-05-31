/**
 * MainLayout
 *
 * Shared layout wrapper for authenticated pages. Renders a transparent nav bar
 * that flows with the page content, followed by an Outlet for page content.
 *
 * @props - none
 */

// packages
import type { FC } from 'react'
import { Outlet } from 'react-router-dom'
import { Button } from 'antd'
import { LogoutOutlined } from '@ant-design/icons'
import styled from 'styled-components'

// local
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useWeatherStore } from '@/store/weather.store'
import { useWeather } from '@/features/weather/hooks/useWeather'
import { getWmo } from '@/features/weather/types'
import { COLORS } from '@/constants'

const Nav = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  background: rgba(13, 13, 26, 0.75);
  backdrop-filter: blur(16px) saturate(160%);
  -webkit-backdrop-filter: blur(16px) saturate(160%);
  border-bottom: 1px solid ${COLORS.glass.border};

  @media (max-width: 480px) {
    padding: 0 16px;
  }
`

const Logo = styled.span`
  font-size: 16px;
  font-weight: 700;
  color: ${COLORS.text.primary};
  letter-spacing: -0.3px;
`

const UserRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

const UserName = styled.span`
  font-size: 13px;
  color: ${COLORS.text.subtitle};

  @media (max-width: 400px) {
    display: none;
  }
`

const MainLayout: FC = () => {
  const { user, logout } = useAuth()
  const selectedCity = useWeatherStore((s) => s.selectedCity)
  const { data: weather } = useWeather(selectedCity)

  const icon = weather ? getWmo(weather.current.weather_code).emoji : '⛅'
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
