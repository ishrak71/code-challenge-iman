/**
 * useLogin
 *
 * TanStack Query mutation that posts credentials to POST /auth/login,
 * persists the returned access token in a cookie, then fetches the current
 * user via GET /auth/me and stores it in the Zustand auth store.
 *
 * useAuth
 *
 * Returns the authenticated user, an isAuthenticated flag, and a logout
 * helper that removes the access token cookie and clears the auth store.
 */

// packages
import { useMutation } from '@tanstack/react-query'
import Cookies from 'js-cookie'

// local
import { useAuthStore } from '@/store/auth.store'
import { COOKIE_KEYS, ROUTES } from '@/constants'
import type { User } from '@/types/user'

// same folder
import type { LoginPayload } from '../types'

export function useLogin() {
  const setUser = useAuthStore((s) => s.setUser)

  return useMutation({
    // TODO: replace with real auth once backend is connected
    // authService.login(payload) → set cookie → authService.me() → return user
    mutationFn: async (payload: LoginPayload) => {
      Cookies.set(COOKIE_KEYS.ACCESS_TOKEN, 'demo_token', { expires: 7, sameSite: 'strict' })
      const mockUser: User = {
        id: 'demo-user',
        email: payload.email,
        name: payload.email.split('@')[0],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      return mockUser
    },
    onSuccess: (user) => {
      setUser(user)
    },
  })
}

export function useAuth() {
  const { user, clearAuth } = useAuthStore()

  function logout() {
    Cookies.remove(COOKIE_KEYS.ACCESS_TOKEN)
    window.location.href = ROUTES.LOGIN
    clearAuth()
  }

  return { user, isAuthenticated: !!user, logout }
}
