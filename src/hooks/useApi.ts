"use client"

import { useSession } from "next-auth/react"
import { useState, useCallback } from "react"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

export interface UseApiState<T> {
  data: T | null
  loading: boolean
  error: Error | null
}

/**
 * Hook for making authenticated API requests in client components
 * @example
 * const { data, loading, error, fetch } = useApi()
 * 
 * // Fetch data
 * const handleFetch = async () => {
 *   const response = await fetch('/api/brands', { method: 'GET' })
 *   const result = await response.json()
 * }
 */
export function useApi() {
  const { data: session } = useSession()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const request = useCallback(
    async <T = any>(
      endpoint: string,
      options: RequestInit & { skipAuth?: boolean } = {}
    ): Promise<T | null> => {
      setLoading(true)
      setError(null)

      try {
        const { skipAuth = false, ...fetchOptions } = options
        const headers = new Headers(fetchOptions.headers || {})

        // Add authentication header
        if (!skipAuth && session?.accessToken) {
          headers.set("Authorization", `Bearer ${session.accessToken}`)
        }

        const url = `${API_URL}${endpoint}`
        const response = await fetch(url, {
          ...fetchOptions,
          headers,
        })

        if (!response.ok) {
          throw new Error(`API Error: ${response.status} ${response.statusText}`)
        }

        const data = await response.json()
        return data as T
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err))
        setError(error)
        return null
      } finally {
        setLoading(false)
      }
    },
    [session?.accessToken]
  )

  return {
    loading,
    error,
    request,
    isAuthenticated: !!session,
  }
}
