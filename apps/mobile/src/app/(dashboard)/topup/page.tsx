"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function TopUpPage() {
  const [amount, setAmount] = React.useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`Funding request of ₦${amount} submitted`)
  }

  return (
    <div className="px-4 pt-4 space-y-5">
      <Header title="Transfer" showBack backFallbackRoute="/" />

      <div className="rounded-2xl p-5 gradient-card text-white">
        <h3 className="text-xl font-bold">Send Money</h3>
        <p className="text-sm text-white/80 mt-1">Transfer instantly and securely</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Recipient"
          type="text"
          placeholder="Account Number"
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
        <Button type="submit" className="w-full">Continue</Button>
      </form>
    </div>
  )
}
