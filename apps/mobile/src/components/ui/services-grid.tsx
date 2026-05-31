"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import {
  Smartphone, Wifi, Gamepad2, Tv, Lightbulb,
  Tags, Gift, UserPlus, Coins, MoreHorizontal,
} from "lucide-react"

interface ServiceItem {
  icon: React.ReactNode
  label: string
  action: string
  color: string
}

const services: ServiceItem[] = [
  { icon: <Smartphone className="h-6 w-6" />, label: "Airtime", action: "/airtime", color: "text-success" },
  { icon: <Wifi className="h-6 w-6" />, label: "Data", action: "/data", color: "text-blue-500" },
  { icon: <Gamepad2 className="h-6 w-6" />, label: "Betting", action: "/betting", color: "text-success" },
  { icon: <Tv className="h-6 w-6" />, label: "TV", action: "/tv", color: "text-purple-500" },
  { icon: <Lightbulb className="h-6 w-6" />, label: "Electricity", action: "/electricity", color: "text-yellow-500" },
  { icon: <Tags className="h-6 w-6" />, label: "Deals", action: "deals", color: "text-success" },
  { icon: <Gift className="h-6 w-6" />, label: "Rewards", action: "rewards", color: "text-yellow-500" },
  { icon: <UserPlus className="h-6 w-6" />, label: "Invite", action: "/invite", color: "text-success" },
  { icon: <Coins className="h-6 w-6" />, label: "Loan", action: "/loan", color: "text-success" },
  { icon: <MoreHorizontal className="h-6 w-6" />, label: "More", action: "/more-services", color: "text-muted-foreground" },
]

export function ServicesGrid({ className }: { className?: string }) {
  const router = useRouter()
  const handleAction = (action: string) => {
    if (action.startsWith("/")) router.push(action)
    else toast.info(action === "invite" ? "Share the app with friends to earn rewards!" : "Stay tuned for exciting features")
  }

  return (
    <div className={cn("bg-card rounded-2xl p-5 border border-border/50", className)}>
      <div className="grid grid-cols-5 gap-5 gap-y-6">
        {services.map((item) => (
          <button
            key={item.label}
            onClick={() => handleAction(item.action)}
            className="flex flex-col items-center gap-2 touch-target"
          >
            <div className={cn(item.color)}>{item.icon}</div>
            <span className="text-xs text-muted-foreground">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
