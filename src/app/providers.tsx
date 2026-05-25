"use client"

import { createContext, useContext } from "react"
import type { Session } from "next-auth"
import { SessionProvider } from "next-auth/react"
import { AppToaster } from "./components/AppToast"
import { ThemeProvider } from "./components/theme/ThemeProvider"

const GoogleClientIdContext = createContext("")

export function useGoogleClientId() {
  return useContext(GoogleClientIdContext)
}

export function Providers({
  children,
  googleClientId = "",
  session,
}: {
  children: React.ReactNode
  googleClientId?: string
  session?: Session | null
}) {
  return (
    <ThemeProvider>
      <GoogleClientIdContext.Provider value={googleClientId}>
        <SessionProvider session={session}>
          {children}
          <AppToaster />
        </SessionProvider>
      </GoogleClientIdContext.Provider>
    </ThemeProvider>
  )
}
