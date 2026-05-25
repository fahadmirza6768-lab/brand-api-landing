import type {
  AuthLoginRequest,
  AuthLoginResponse,
  AuthVerifyOtpRequest,
  AuthVerifyOtpResponse,
  AuthGoogleLoginRequest,
  AuthGoogleLoginResponse,
  AuthUser,
  AuthRefreshRequest,
  AuthRefreshResponse,
} from "@/types/auth"
import { AUTH_ENDPOINTS } from "./auth.endpoints"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:3000"

export class BackendApiError extends Error {
  name = "BackendApiError"
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

function getApiErrorMessage(errorBody: unknown) {
  if (isRecord(errorBody)) {
    if (Array.isArray(errorBody.detail)) {
      const messages = errorBody.detail
        .map((detail) => (isRecord(detail) ? detail.msg : undefined))
        .filter((message: unknown): message is string => typeof message === "string" && message.trim().length > 0)

      if (messages.length > 0) {
        return messages.join(" ")
      }
    }

    if (typeof errorBody.detail === "string" && errorBody.detail.trim()) {
      return errorBody.detail
    }

    if (typeof errorBody.message === "string" && errorBody.message.trim()) {
      return errorBody.message
    }

    if (typeof errorBody.error === "string" && errorBody.error.trim()) {
      return errorBody.error
    }
  }
}

async function fetchJson<T>(path: string, init: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${path}`

  const response = await fetch(url, {
    ...init,
    mode: "cors",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(init.headers || {}),
    },
    cache: "no-store",
  })

  const text = await response.text()
  let json: unknown = undefined
  try {
    json = text ? JSON.parse(text) : {}
  } catch {
    throw new BackendApiError("")
  }

  if (!response.ok) {
    const errorMessage = getApiErrorMessage(json)
    throw new BackendApiError(errorMessage || "")
  }

  return json as T
}

export async function sendLoginOtp(payload: AuthLoginRequest): Promise<AuthLoginResponse> {
  return fetchJson<AuthLoginResponse>(AUTH_ENDPOINTS.login, {
    method: "POST",
    body: JSON.stringify(payload),
  })
}

export async function verifyOtp(payload: AuthVerifyOtpRequest): Promise<AuthVerifyOtpResponse> {
  return fetchJson<AuthVerifyOtpResponse>(AUTH_ENDPOINTS.verifyOtp, {
    method: "POST",
    body: JSON.stringify(payload),
  })
}

export async function googleLogin(payload: AuthGoogleLoginRequest): Promise<AuthGoogleLoginResponse> {
  return fetchJson<AuthGoogleLoginResponse>(AUTH_ENDPOINTS.googleLogin, {
    method: "POST",
    body: JSON.stringify({
      credential: payload.credential.trim(),
      device_id: payload.device_id.trim(),
    }),
  })
}

export async function resendOtp(payload: AuthLoginRequest): Promise<AuthLoginResponse> {
  return fetchJson<AuthLoginResponse>(AUTH_ENDPOINTS.resendOtp, {
    method: "POST",
    body: JSON.stringify(payload),
  })
}

export async function fetchCurrentUser(accessToken: string): Promise<AuthUser> {
  return fetchJson<AuthUser>(AUTH_ENDPOINTS.me, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
}

export async function refreshUserToken(payload: AuthRefreshRequest): Promise<AuthRefreshResponse> {
  return fetchJson<AuthRefreshResponse>(AUTH_ENDPOINTS.refresh, {
    method: "POST",
    body: JSON.stringify(payload),
  })
}

export async function logoutUser(accessToken: string): Promise<void> {
  await fetchJson(AUTH_ENDPOINTS.logout, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })
}
