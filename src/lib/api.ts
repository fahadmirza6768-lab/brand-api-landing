import { getSession } from "next-auth/react"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

export interface ApiRequestOptions extends RequestInit {
  skipAuth?: boolean
}

/**
 * Make authenticated API requests with session token
 * @param endpoint - API endpoint path (e.g., '/api/brands')
 * @param options - Fetch options + skipAuth flag
 * @returns Response from API
 */
export async function apiCall(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<Response> {
  const { skipAuth = false, ...fetchOptions } = options

  const headers = new Headers(fetchOptions.headers || {})

  // Add authentication header if user is authenticated
  if (!skipAuth) {
    const session = await getSession()
    if (session?.accessToken) { 
      headers.set("Authorization", `Bearer ${session.accessToken}`)
    }
  }

  // Merge headers
  const mergedOptions: RequestInit = {
    ...fetchOptions,
    headers,
  }

  const url = `${API_URL}${endpoint}`

  const response = await fetch(url, mergedOptions)

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`)
  }

  return response
}

/**
 * Make authenticated API request and parse JSON response
 * @param endpoint - API endpoint path
 * @param options - Fetch options
 * @returns Parsed JSON response
 */
export async function apiGet<T = any>(
  endpoint: string,
  options?: ApiRequestOptions
): Promise<T> {
  const response = await apiCall(endpoint, {
    ...options,
    method: "GET",
  })
  return response.json()
}

/**
 * Make authenticated POST request
 */
export async function apiPost<T = any>(
  endpoint: string,
  data?: any,
  options?: ApiRequestOptions
): Promise<T> {
  const response = await apiCall(endpoint, {
    ...options,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    body: data ? JSON.stringify(data) : undefined,
  })
  return response.json()
}

/**
 * Make authenticated PUT request
 */
export async function apiPut<T = any>(
  endpoint: string,
  data?: any,
  options?: ApiRequestOptions
): Promise<T> {
  const response = await apiCall(endpoint, {
    ...options,
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    body: data ? JSON.stringify(data) : undefined,
  })
  return response.json()
}

/**
 * Make authenticated DELETE request
 */
export async function apiDelete<T = any>(
  endpoint: string,
  options?: ApiRequestOptions
): Promise<T> {
  const response = await apiCall(endpoint, {
    ...options,
    method: "DELETE",
  })
  return response.json()
}
