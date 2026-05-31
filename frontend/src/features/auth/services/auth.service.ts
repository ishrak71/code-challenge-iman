/**
 * authService
 *
 * HTTP client for the /auth endpoints.
 *
 * @method login   POST /auth/login  → ApiResponse<AuthTokens>
 * @method me      GET  /auth/me     → ApiResponse<User>
 * @method logout  POST /auth/logout → void
 */

// local
import api from '@/services/api'
import { ENDPOINTS } from '@/constants'
import type { LoginPayload, AuthTokens } from '@/types/auth'
import type { User } from '@/types/user'
import type { ApiResponse } from '@/types/api'

export const authService = {
  async login(payload: LoginPayload): Promise<ApiResponse<AuthTokens>> {
    const { data } = await api.post<ApiResponse<AuthTokens>>(ENDPOINTS.AUTH.LOGIN, payload)
    return data
  },

  async me(): Promise<ApiResponse<User>> {
    const { data } = await api.get<ApiResponse<User>>(ENDPOINTS.AUTH.ME)
    return data
  },

  async logout(): Promise<void> {
    await api.post(ENDPOINTS.AUTH.LOGOUT)
  },
}
