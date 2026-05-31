"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

const plans = ["1GB", "2GB", "5GB", "10GB"]

export default function DataPage() {
  const [phone, setPhone] = React.useState("")
  const [selectedPlan, setSelectedPlan] = React.useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Data purchase of ${selectedPlan} for ${phone} initiated`)
  }

  return (
    <div className="px-4 pt-4 space-y-5">
      <Header title="Data" showBack backFallbackRoute="/" />

      <div className="rounded-2xl p-5 gradient-card text-white">
        <h3 className="text-xl font-bold">Buy Data</h3>
        <p className="text-sm text-white/80 mt-1">Affordable internet plans</p>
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
          <label className="block text-sm font-medium text-foreground mb-3">Data Plan</label>
          <div className="grid grid-cols-4 gap-3">
            {plans.map((p) => (
              <button
                type="button"
                key={p}
                onClick={() => setSelectedPlan(p)}
                className={cn(
                  "rounded-2xl border py-4 text-sm font-medium transition-all",
                  selectedPlan === p
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/50"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" className="w-full">Buy Data</Button>
      </form>
    </div>
  )
}
