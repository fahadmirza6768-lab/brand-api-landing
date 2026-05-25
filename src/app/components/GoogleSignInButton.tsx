"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Script from "next/script"
import { Loader } from "lucide-react"

interface GoogleSignInButtonProps {
  clientId: string
  disabled?: boolean
  loading?: boolean
  onCredential: (credential: string) => void
  onError: (message: string) => void
}

function GoogleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  )
}

export function GoogleSignInButton({
  clientId,
  disabled = false,
  loading = false,
  onCredential,
  onError,
}: GoogleSignInButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null)
  const normalizedClientId = clientId.trim()
  const [scriptReady, setScriptReady] = useState(false)
  const [buttonReady, setButtonReady] = useState(false)

  const handleCredential = useCallback(
    (response: { credential?: string }) => {
      if (!response.credential) {
        onError("Google sign-in did not return a credential. Please try again.")
        return
      }
      onCredential(response.credential)
    },
    [onCredential, onError]
  )

  useEffect(() => {
    setButtonReady(false)

    if (!normalizedClientId || !scriptReady || !window.google?.accounts?.id || !buttonRef.current) {
      return
    }

    window.google.accounts.id.initialize({
      client_id: normalizedClientId,
      callback: handleCredential,
      auto_select: false,
      cancel_on_tap_outside: true,
      ux_mode: "popup",
    })

    buttonRef.current.innerHTML = ""
    window.google.accounts.id.renderButton(buttonRef.current, {
      type: "standard",
      theme: "outline",
      size: "large",
      text: "continue_with",
      shape: "rectangular",
      logo_alignment: "left",
      width: buttonRef.current.offsetWidth || 356,
    })
    setButtonReady(true)
  }, [normalizedClientId, handleCredential, scriptReady])

  if (!normalizedClientId) {
    return (
      <button
        type="button"
        disabled
        className="flex h-12 w-full items-center justify-center rounded-md border border-border-subtle bg-bg-surface-1 text-sm font-bold text-text-40"
      >
        Google sign-in unavailable
      </button>
    )
  }

  return (
    <>
      <Script
        id="google-signin-sdk"
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
        onError={() => onError("Unable to load Google sign-in. Please try again.")}
      />

      {/* Hidden real Google button (handles actual auth) */}
      <div className="sr-only absolute" aria-hidden="true">
        <div ref={buttonRef} />
      </div>

      {/* Custom styled button */}
      <button
        type="button"
        disabled={disabled || loading || !buttonReady}
        onClick={() => {
          if (buttonReady && buttonRef.current) {
            const btn = buttonRef.current.querySelector("div[role=button]") as HTMLElement | null
            btn?.click()
          }
        }}
        className="flex h-12 w-full cursor-pointer items-center justify-center rounded-md border border-border bg-card text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader className="h-4 w-4 animate-spin" style={{ marginRight: 16 }} />
            Continuing...
          </>
        ) : (
          <>
            <GoogleIcon />
            <span style={{ marginLeft: 16 }}>Continue with Google</span>
          </>
        )}
      </button>
    </>
  )
}
