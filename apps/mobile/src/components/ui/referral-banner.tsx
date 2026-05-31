"use client"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export function ReferralBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-950/20 dark:to-green-950/20 p-5 border border-emerald-100/50 dark:border-emerald-900/20">
      <p className="text-sm text-muted-foreground">Invite friends to FinPay</p>
      <h2 className="text-3xl font-bold text-foreground mt-1">₦15,000</h2>
      <p className="text-sm text-muted-foreground mt-1">Referral Bonus</p>
      <Button
        className="mt-4"
        onClick={() => toast.info("Share your referral link with friends to earn ₦15,000 per referral!")}
      >
        Invite Now
      </Button>
    </div>
  )
}
