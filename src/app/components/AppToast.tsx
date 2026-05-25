"use client"

import { useEffect } from "react"
import { Toaster, toast } from "sonner"
import { useThemeContext } from "./theme/ThemeProvider"

const successToastKey = "brandapi:success-toast"

export function AppToaster() {
  const { currentTheme } = useThemeContext()

  useEffect(() => {
    const message = window.sessionStorage.getItem(successToastKey)

    if (!message) return

    window.sessionStorage.removeItem(successToastKey)
    toast.success(message)
  }, [])

  return (
    <Toaster
      richColors
      theme={currentTheme}
      position="top-right"
      toastOptions={{
        className: "font-sans",
      }}
    />
  )
}

export function showSuccessToast(message: string) {
  toast.success(message)
}

export function showErrorToast(message: string) {
  toast.error(message)
}

export function queueSuccessToast(message: string) {
  window.sessionStorage.setItem(successToastKey, message)
}
