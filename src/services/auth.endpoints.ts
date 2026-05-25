export const AUTH_ENDPOINTS = { 
  login: "/api/v1/auth/login",
  logout: "/api/v1/auth/logout",
  me: "/api/v1/auth/me",
  refresh: "/api/v1/auth/refresh",
  resendOtp: "/api/v1/auth/resend-otp",
  verifyOtp: "/api/v1/auth/verify-otp",
  googleLogin: "/api/v1/auth/google-login",
} as const

export const HEALTH_ENDPOINTS = {
  health: "/health",
  database: "/health/db",
} as const

export const BRAND_COLLECTION_ENDPOINTS = {
  apiKeyQuota: "/api/v1/api_key/quota",
  logo: "/api/v1/brand_logo",
  fetch: "/api/v1/brandfetch",
  list: "/api/v1/brands",
  search: "/api/v1/brand_search",
} as const

export const BRAND_PUBLIC_COLLECTION_ENDPOINTS = {
  logo: "/api/v1/public/brand_logo",
  fetch: "/api/v1/public/brandfetch",
  list: "/api/v1/public/brands",
  search: "/api/v1/public/brand_search",
} as const

export const BRAND_ENDPOINTS = BRAND_COLLECTION_ENDPOINTS

export const ROOT_ENDPOINTS = {
  root: "/",
} as const

export const API_ENDPOINTS = {
  auth: AUTH_ENDPOINTS,
  health: HEALTH_ENDPOINTS,
  brand: BRAND_COLLECTION_ENDPOINTS,
  brandPublic: BRAND_PUBLIC_COLLECTION_ENDPOINTS,
  root: ROOT_ENDPOINTS.root,
} as const
