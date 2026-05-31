"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { useRouter } from "next/navigation"
import { SplashOverlay } from "@/components/ui/splash-overlay"
import { useAuthStore } from "@/store/auth-store"

const BottomNav = dynamic(() => import("@/components/ui/bottom-nav").then(m => m.BottomNav), { ssr: false })

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()
  const [showSplash, setShowSplash] = React.useState(true)

  React.useEffect(() => {
    const hasSeen = sessionStorage.getItem("splash_seen")

    if (hasSeen) {
      setShowSplash(false)
    } else {
      setTimeout(() => {
        setShowSplash(false)
        sessionStorage.setItem("splash_seen", "1")
      }, 2000)
    }

    const t = setTimeout(() => {
      // Zustand persist has hydrated by now - check auth
      const { isAuthenticated: auth } = useAuthStore.getState()
      if (!auth) {
        router.replace("/auth/login")
      }
    }, 100)
    return () => clearTimeout(t)
  }, [router])

  return (
    <div className="min-h-screen bg-background pb-20">
      <main className="mx-auto max-w-lg">
        {children}
      </main>
      <BottomNav />

      {showSplash && (
        <div className="fixed inset-0 z-50">
          <SplashOverlay />
        </div>
      )}
    </div>
  )
}
