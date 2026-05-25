import type { AuthTokenResponse } from "@/types/auth"

export const AUTH_SESSION_MAX_AGE_SECONDS = 30 * 24 * 60 * 60

const REFRESH_BUFFER_MS = 60 * 1000
const SECONDS_TIMESTAMP_THRESHOLD = 10_000_000_000

export function getDisplayName(email: string) {
  return email.split("@")[0] || email
}

export function getAccessTokenExpiresAt(response: AuthTokenResponse) {
  if (typeof response.expires_at === "number") {
    return response.expires_at > SECONDS_TIMESTAMP_THRESHOLD
      ? response.expires_at
      : response.expires_at * 1000
  }

  if (typeof response.expires_at === "string") {
    const timestamp = Date.parse(response.expires_at)
    return Number.isNaN(timestamp) ? undefined : timestamp
  }

  if (typeof response.expires_in === "number") {
    return Date.now() + response.expires_in * 1000
  }

  return undefined
}

export function shouldRefreshAccessToken(expiresAt?: number) {
  return typeof expiresAt === "number" && Date.now() >= expiresAt - REFRESH_BUFFER_MS
}
