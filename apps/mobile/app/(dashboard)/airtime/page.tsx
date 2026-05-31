"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

const networks = ["MTN", "Airtel", "Glo", "9mobile"]
const amounts = ["₦100", "₦200", "₦500", "₦1,000"]

export default function AirtimePage() {
  const [phone, setPhone] = React.useState("")
  const [selectedNetwork, setSelectedNetwork] = React.useState("")
  const [selectedAmount, setSelectedAmount] = React.useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Airtime purchase of ${selectedAmount} for ${phone} initiated`)
  }

  return (
    <div className="px-4 pt-4 space-y-5">
      <Header title="Airtime" showBack backFallbackRoute="/" />

      <div className="rounded-2xl p-5 gradient-card text-white">
        <h3 className="text-xl font-bold">Buy Airtime</h3>
        <p className="text-sm text-white/80 mt-1">Fast and secure recharge</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Phone Number"
          type="tel"
          placeholder="080 XXXX XXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Network</label>
          <div className="grid grid-cols-4 gap-3">
            {networks.map((n) => (
              <button
                type="button"
                key={n}
                onClick={() => setSelectedNetwork(n)}
                className={cn(
                  "rounded-2xl border py-4 text-sm font-medium transition-all",
                  selectedNetwork === n
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/50"
                )}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Amount</label>
          <div className="grid grid-cols-4 gap-3">
            {amounts.map((a) => (
              <button
                type="button"
                key={a}
                onClick={() => setSelectedAmount(a)}
                className={cn(
                  "rounded-xl py-3 text-sm font-medium transition-all",
                  selectedAmount === a
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" className="w-full">Continue</Button>
      </form>
    </div>
  )
}
