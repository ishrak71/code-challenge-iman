/**
 * ProtectedRoute
 *
 * Route guard that redirects unauthenticated users to /login.
 * Checks for both a valid access token cookie and a user in the auth store.
 * Preserves the originally requested path via `state.from` so the app can
 * redirect back after a successful login.
 *
 * @props - none (renders an Outlet for nested routes)
 */

// packages
import type { FC } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Cookies from 'js-cookie'

// local
import { useAuthStore } from '@/store/auth.store'
import { ROUTES, COOKIE_KEYS } from '@/constants'

const ProtectedRoute: FC = () => {
  const user = useAuthStore((s) => s.user)
  const token = Cookies.get(COOKIE_KEYS.ACCESS_TOKEN)
  const location = useLocation()

  if (!user || !token) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
  }

  return <Outlet />
}

export default ProtectedRoute
