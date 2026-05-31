"use client"

import { Header } from "@/components/ui/header"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"
import { toast } from "sonner"
import * as React from "react"

const referralCode = "FP1234567"

export default function InvitePage() {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode)
    setCopied(true)
    toast.success("Referral code copied!")
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="px-4 pt-4 space-y-5">
      <Header title="Invite & Earn" showBack backFallbackRoute="/" />

      <div className="rounded-2xl p-5 gradient-card text-white">
        <h3 className="text-xl font-bold">Earn ₦15,000</h3>
        <p className="text-sm text-white/80 mt-1">Invite your friends now</p>
      </div>

      <div className="rounded-2xl p-5 bg-muted/50 space-y-4">
        <h3 className="font-semibold">Referral Code</h3>
        <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border">
          <span className="text-lg font-bold tracking-wider">{referralCode}</span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="text-sm text-muted-foreground">
          Share your referral link and earn rewards.
        </p>
      </div>

      <Button className="w-full" onClick={() => toast.info("Share your referral link with friends!")}>
        Invite Now
      </Button>
    </div>
  )
}
