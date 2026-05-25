"use client"

import { useSession } from "next-auth/react"
import { useLogout } from "@/hooks/useLogout"

export function useAuth() {
  const { data: session, status, update } = useSession()
  const logoutState = useLogout()

  return {
    accessToken: session?.accessToken,
    apiKey: session?.apiKey,
    error: session?.error,
    isAuthenticated: status === "authenticated",
    isLoading: status === "loading",
    logout: logoutState.logout,
    logoutError: logoutState.error,
    logoutLoading: logoutState.loading,
    session,
    update,
    user: session?.user ?? null,
  }
}
