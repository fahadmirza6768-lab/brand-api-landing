import { apiGet, apiPost } from "@/lib/api"
import type {
  AuthLoginRequest,
  AuthLoginResponse,
  AuthGoogleLoginRequest,
  AuthGoogleLoginResponse,
  AuthRefreshRequest,
  AuthRefreshResponse,
  AuthUser,
  AuthVerifyOtpRequest,
  AuthVerifyOtpResponse,
} from "@/types/auth"
import { AUTH_ENDPOINTS } from "./auth.endpoints"

export function sendLoginOtp(payload: AuthLoginRequest) {
  return apiPost<AuthLoginResponse>(AUTH_ENDPOINTS.login, payload, { skipAuth: true })
}

export function resendOtp(payload: AuthLoginRequest) {
  return apiPost<AuthLoginResponse>(AUTH_ENDPOINTS.resendOtp, payload, { skipAuth: true })
}

export function verifyOtp(payload: AuthVerifyOtpRequest) {
  return apiPost<AuthVerifyOtpResponse>(AUTH_ENDPOINTS.verifyOtp, payload, { skipAuth: true })
}

export function googleLogin(payload: AuthGoogleLoginRequest) {
  return apiPost<AuthGoogleLoginResponse>(AUTH_ENDPOINTS.googleLogin, payload, { skipAuth: true })
}

export function fetchCurrentUser(accessToken: string) {
  return apiGet<AuthUser>(AUTH_ENDPOINTS.me, {
    headers: { Authorization: `Bearer ${accessToken}` },
    skipAuth: true,
  })
}

export function refreshUserToken(payload: AuthRefreshRequest) {
  return apiPost<AuthRefreshResponse>(AUTH_ENDPOINTS.refresh, payload, { skipAuth: true })
}

export async function logoutUser(accessToken: string) {
  await apiPost<void>(AUTH_ENDPOINTS.logout, undefined, {
    headers: { Authorization: `Bearer ${accessToken}` },
    skipAuth: true,
  })
}
