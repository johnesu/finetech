"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function ElectricityPage() {
  const [meterNo, setMeterNo] = React.useState("")
  const [amount, setAmount] = React.useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Electricity bill payment of ₦${amount} for meter ${meterNo} initiated`)
  }

  return (
    <div className="px-4 pt-4 space-y-5">
      <Header title="Electricity" showBack backFallbackRoute="/" />

      <div className="rounded-2xl p-5 gradient-card text-white">
        <h3 className="text-xl font-bold">Pay Bills</h3>
        <p className="text-sm text-white/80 mt-1">Instant electricity payment</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Meter Number"
          type="text"
          placeholder="Enter meter number"
          value={meterNo}
          onChange={(e) => setMeterNo(e.target.value)}
          required
        />
        <Input
          label="Amount"
          type="number"
          placeholder="₦ Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <Button type="submit" className="w-full">Pay Bill</Button>
      </form>
    </div>
  )
}
