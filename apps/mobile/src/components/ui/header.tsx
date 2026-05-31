"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { ChevronLeft, Bell } from "lucide-react"

interface HeaderProps {
  title?: string
  showBack?: boolean
  showNotification?: boolean
  onNotificationClick?: () => void
  rightAction?: React.ReactNode
  className?: string
  backFallbackRoute?: string
}

export function Header({
  title,
  showBack = false,
  showNotification = false,
  onNotificationClick,
  rightAction,
  className,
  backFallbackRoute,
}: HeaderProps) {
  const router = useRouter()

  const handleBack = () => {
    if (backFallbackRoute) {
      router.push(backFallbackRoute)
    } else {
      router.back()
    }
  }

  return (
    <header
      className={cn(
        "flex items-center justify-between h-14 px-4 sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border/50",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={handleBack}
            className="touch-target flex items-center justify-center rounded-xl hover:bg-muted transition-colors -ml-2"
            aria-label="Go back"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        {title && (
          <h1 className="text-lg font-semibold">{title}</h1>
        )}
      </div>
      <div className="flex items-center gap-2">
        {rightAction}
        {showNotification && (
          <button
            onClick={onNotificationClick}
            className="touch-target flex items-center justify-center rounded-xl hover:bg-muted transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-error" />
          </button>
        )}
      </div>
    </header>
  )
}
