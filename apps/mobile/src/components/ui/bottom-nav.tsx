"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, BarChart3, QrCode, Wallet, User } from "lucide-react"
import { toast } from "sonner"

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: BarChart3, label: "Finance", href: "/analytics" },
  { icon: QrCode, label: "", href: "qr", isPay: true },
  { icon: Wallet, label: "Cards", href: "/cards" },
  { icon: User, label: "Me", href: "/profile" },
]

export function BottomNav() {
  const pathname = usePathname()
  const router = useRouter()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-lg px-2">
        <div className="flex items-center justify-around py-1">
          {navItems.map((item) => {
            if (item.isPay) {
              return (
                <button
                  key="pay"
                  onClick={() => toast.info("Scan or display QR code to make payments")}
                  className="flex flex-col items-center -mt-5 touch-target"
                >
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg">
                    <QrCode className="h-6 w-6" />
                  </div>
                </button>
              )
            }
            const active = isActive(item.href)
            const Icon = item.icon
            return (
              <button
                key={item.label}
                onClick={() => router.push(item.href)}
                className={cn(
                  "flex flex-col items-center gap-0.5 py-2 px-3 rounded-xl transition-all duration-200 touch-target",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className={cn("h-5 w-5 transition-all", active && "scale-110")} />
                <span className={cn("text-[10px] font-medium", active ? "opacity-100" : "opacity-70")}>
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
