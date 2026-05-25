import { useCallback, useState } from "react"
import { signOut, useSession } from "next-auth/react"
import { BackendApiError, logoutUser } from "@/services/authService"
import { queueSuccessToast, showErrorToast } from "@/app/components/AppToast"

export function useLogout() {
  const { data: session } = useSession()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const logout = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      if (session?.accessToken) {
        await logoutUser(session.accessToken)
      }
    } catch (error) {
      const message =
        error instanceof BackendApiError && error.message.trim()
          ? error.message
          : "Error calling logout API"
      setError(message)
      showErrorToast(message)
      console.error("Error calling logout API:", error)
    } finally {
      try {
        queueSuccessToast("Signed out successfully.")
        await signOut({ redirect: true, callbackUrl: "/" })
      } finally {
        setLoading(false)
      }
    }
  }, [session?.accessToken])

  return { error, loading, logout }
}
