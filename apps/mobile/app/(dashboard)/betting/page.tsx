"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { toast } from "sonner"

const providers = ["Bet9ja", "SportyBet", "1xBet", "Nairabet"]

export default function BettingPage() {
  const handleProvider = (name: string) => {
    toast.info(`Funding ${name} wallet coming soon`)
  }

  return (
    <div className="px-4 pt-4 space-y-5">
      <Header title="Betting" showBack backFallbackRoute="/" />

      <div className="rounded-2xl p-5 gradient-card text-white">
        <h3 className="text-xl font-bold">Fund Betting Wallet</h3>
        <p className="text-sm text-white/80 mt-1">Fast deposits to betting accounts</p>
      </div>

      <div className="space-y-3">
        {providers.map((p) => (
          <button
            key={p}
            onClick={() => handleProvider(p)}
            className="w-full flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted/80 transition-colors"
          >
            <span className="font-medium">{p}</span>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>
        ))}
      </div>

      <Button className="w-full" onClick={() => toast.info("Select a betting provider above")}>
        Fund Wallet
      </Button>
    </div>
  )
}
