import NextAuth, { CredentialsSignin } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import { BackendApiError, googleLogin, verifyOtp } from "@/services/authService"

const googleClientId =
  process.env.AUTH_GOOGLE_ID?.trim() ||
  process.env.GOOGLE_CLIENT_ID?.trim() ||
  process.env.GOOGLE_WEB_CLIENT_ID?.trim() ||
  ""

const googleClientSecret = process.env.AUTH_GOOGLE_SECRET?.trim() || ""

class BackendCredentialsError extends CredentialsSignin {
  code: string

  constructor(message: string) {
    super()
    this.code = message
  }
}

function getAuthErrorMessage(error: unknown) {
  if (error instanceof BackendApiError && error.message.trim()) {
    return error.message
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    ...(googleClientId && googleClientSecret
      ? [
          GoogleProvider({
            clientId: googleClientId,
            clientSecret: googleClientSecret,
          }),
        ]
      : []),
    CredentialsProvider({
      name: "OTP",
      credentials: {
        email: {
          label: "Email",
          type: "text",
          placeholder: "user@brandapi.com",
        },
        otp: { label: "OTP", type: "text", placeholder: "123456" },
        device_id: { label: "Device ID", type: "hidden" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.otp || !credentials?.device_id) {
          return null
        }

        const email = String(credentials.email)
        const otp = String(credentials.otp)
        const deviceId = String(credentials.device_id)

        let response
        try {
          response = await verifyOtp({
            email,
            otp_code: otp,
            device_id: deviceId,
          })
        } catch (error) {
          const message = getAuthErrorMessage(error)
          if (message) {
            throw new BackendCredentialsError(message)
          }

          return null
        }

        if (!response?.access_token || !response?.user_id) {
          return null
        }

        return {
          id: response.user_id,
          email: response.email,
          name: response.email.split("@")[0],
          accessToken: response.access_token,
          apiKey: response.api_key,
        }
      },
    }),
    CredentialsProvider({
      id: "google-login",
      name: "Google Login",
      credentials: {
        credential: { label: "Google Credential", type: "text" },
        device_id: { label: "Device ID", type: "hidden" },
      },
      async authorize(credentials) {
        if (!credentials?.credential || !credentials?.device_id) {
          return null
        }

        const idToken = String(credentials.credential).trim()
        const deviceId = String(credentials.device_id).trim()

        if (!idToken || !deviceId) {
          return null
        }

        let response
        try {
          response = await googleLogin({
            credential: idToken,
            device_id: deviceId,
          })
        } catch (error) {
          const message = getAuthErrorMessage(error)
          if (message) {
            throw new BackendCredentialsError(message)
          }

          return null
        }

        if (!response?.access_token || !response?.user_id) {
          return null
        }

        return {
          id: response.user_id,
          email: response.email,
          name: response.email.split("@")[0],
          accessToken: response.access_token,
          apiKey: response.api_key,
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  jwt: {
    maxAge: 30 * 24 * 60 * 60,
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.email = user.email
        token.name = user.name
        token.accessToken = user.accessToken
        token.apiKey = user.apiKey
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id ?? ""
        session.user.email = token.email ?? ""
        session.user.name = token.name ?? ""
        session.accessToken = token.accessToken
        session.apiKey = token.apiKey
      }
      return session
    },
  },
})
