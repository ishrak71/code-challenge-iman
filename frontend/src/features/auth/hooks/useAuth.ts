import { useAuthStore } from '@/store/auth.store'
import { authService } from '../services/auth.service'
import type { LoginPayload } from '../types'

export function useAuth() {
  const { user, accessToken, setAuth, clearAuth } = useAuthStore()

  async function login(payload: LoginPayload) {
    const { data } = await authService.login(payload)
    const me = await authService.me()
    setAuth(me.data, data.accessToken)
  }

  async function logout() {
    await authService.logout()
    clearAuth()
  }

  return { user, accessToken, isAuthenticated: !!user, login, logout }
}
