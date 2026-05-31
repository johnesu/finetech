"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

const services = [
  { icon: "✈️", label: "Flight" },
  { icon: "🚌", label: "Transport" },
  { icon: "🎓", label: "School" },
  { icon: "🏨", label: "Hotel" },
  { icon: "🛡️", label: "Insurance" },
  { icon: "💳", label: "Cards" },
  { icon: "🎁", label: "Rewards" },
  { icon: "•••", label: "More" },
]

export default function MoreServicesPage() {
  return (
    <div className="px-4 pt-4 space-y-5">
      <Header title="More Services" showBack backFallbackRoute="/" />

      <div className="grid grid-cols-4 gap-5 gap-y-8">
        {services.map((s) => (
          <button
            key={s.label}
            onClick={() => toast.info(`${s.label} service coming soon`)}
            className="flex flex-col items-center gap-2 touch-target"
          >
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-muted text-xl">
              {s.icon}
            </div>
            <span className="text-xs text-muted-foreground">{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
