"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

const packages = ["DSTV Premium", "DSTV Compact", "DSTV Confam", "GOtv Max", "GOtv Plus", "StarTimes"]

export default function TVPage() {
  const [decoderNo, setDecoderNo] = React.useState("")
  const [selectedPackage, setSelectedPackage] = React.useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`TV subscription for ${selectedPackage} on ${decoderNo} initiated`)
  }

  return (
    <div className="px-4 pt-4 space-y-5">
      <Header title="TV" showBack backFallbackRoute="/" />

      <div className="rounded-2xl p-5 gradient-card text-white">
        <h3 className="text-xl font-bold">TV Subscription</h3>
        <p className="text-sm text-white/80 mt-1">DSTV, GOtv and StarTimes</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Decoder Number"
          type="text"
          placeholder="Smartcard Number"
          value={decoderNo}
          onChange={(e) => setDecoderNo(e.target.value)}
          required
        />

        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Select Package</label>
          <div className="space-y-2">
            {packages.map((p) => (
              <button
                type="button"
                key={p}
                onClick={() => setSelectedPackage(p)}
                className="w-full flex items-center justify-between p-4 rounded-xl border border-border text-left hover:border-primary/50 transition-colors"
              >
                <span className="text-sm font-medium">{p}</span>
                <div className={`h-4 w-4 rounded-full border-2 ${selectedPackage === p ? "border-primary bg-primary" : "border-muted-foreground"}`} />
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" className="w-full">Continue</Button>
      </form>
    </div>
  )
}
