import { refreshUserToken } from "@/services/authService"
import type { AuthRefreshRequest } from "@/types/auth"

export function useTokenRefresh() {
  const refresh = async (refreshToken: string) => {
    try {
      const payload: AuthRefreshRequest = { refresh_token: refreshToken }
      const response = await refreshUserToken(payload)
      return response
    } catch (error) {
      console.error("Error refreshing token:", error)
      throw error
    }
  }

  return { refresh }
}
