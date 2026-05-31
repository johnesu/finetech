"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { toast } from "sonner"

interface ServicePageProps {
  title: string
  icon: React.ReactNode
  description: string
}

export function ServicePage({ title, icon, description }: ServicePageProps) {
  const [amount, setAmount] = React.useState("")
  const [phone, setPhone] = React.useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(`${title} purchase initiated`)
  }

  return (
    <div className="px-4 pt-4 space-y-5">
      <Header title={title} showBack backFallbackRoute="/" />

      <Card>
        <CardContent className="pt-6 pb-6">
          <div className="flex flex-col items-center text-center gap-3 mb-6">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-success/10 text-success">
              {icon}
            </div>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Phone Number"
              type="tel"
              placeholder="08012345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <Input
              label="Amount"
              type="number"
              placeholder="₦0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            <Button type="submit" className="w-full">
              Continue
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
