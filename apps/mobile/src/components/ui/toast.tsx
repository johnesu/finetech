"use client"

import { Toaster as SonnerToaster } from "sonner"

export function ToastProvider() {
  return (
    <SonnerToaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        className: "rounded-xl border border-border/50 shadow-lg",
      }}
      closeButton
      richColors
    />
  )
}
