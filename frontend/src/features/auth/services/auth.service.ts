import api from '@/services/api'
import type { LoginPayload, AuthTokens, User } from '@/types'
import type { ApiResponse } from '@/types'

export const authService = {
  async login(payload: LoginPayload): Promise<ApiResponse<AuthTokens>> {
    const { data } = await api.post<ApiResponse<AuthTokens>>('/auth/login', payload)
    return data
  },

  async me(): Promise<ApiResponse<User>> {
    const { data } = await api.get<ApiResponse<User>>('/auth/me')
    return data
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout')
  },
}
