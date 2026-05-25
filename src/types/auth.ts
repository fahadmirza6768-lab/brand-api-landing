export interface AuthLoginRequest {
  email: string
  device_id: string
}

export interface AuthLoginResponse {
  email: string
  message?: string
}

export interface AuthVerifyOtpRequest {
  email: string
  otp_code: string
  device_id: string
}

export interface AuthGoogleLoginRequest {
  credential: string
  device_id: string
}

export interface AuthUser {
  user_id: string
  email: string
  access_token: string
  api_key: string
}

export interface AuthTokenResponse {
  access_token: string
  api_key: string
  expires_at?: number | string
  expires_in?: number
  refresh_token?: string
}

export interface AuthVerifyOtpResponse extends AuthTokenResponse {
  user_id: string
  email: string
}

export interface AuthGoogleLoginResponse extends AuthTokenResponse {
  user_id: string
  email: string
  message: string
}

export interface AuthRefreshRequest {
  refresh_token: string
}

export interface AuthRefreshResponse extends AuthTokenResponse {
  user_id: string
  email: string
}
