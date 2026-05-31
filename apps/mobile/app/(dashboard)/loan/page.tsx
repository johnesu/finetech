"use client"

import { Header } from "@/components/ui/header"
import { Button } from "@/components/ui/button"
import { Percent, Zap, Wallet } from "lucide-react"
import { toast } from "sonner"

export default function LoanPage() {
  return (
    <div className="px-4 pt-4 space-y-5">
      <Header title="Loan" showBack backFallbackRoute="/" />

      <div className="rounded-2xl p-5 gradient-card text-white">
        <h3 className="text-xl font-bold">Instant Loan</h3>
        <p className="text-sm text-white/80 mt-1">Get quick access to funds</p>
      </div>

      <div className="rounded-2xl p-5 bg-muted/50">
        <p className="text-sm text-muted-foreground">Available Limit</p>
        <h1 className="text-4xl font-bold mt-2 text-foreground">₦500,000</h1>
        <div className="flex justify-between mt-6 text-center">
          <div>
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary mx-auto mb-2">
              <Percent className="h-5 w-5" />
            </div>
            <p className="text-xs text-muted-foreground">Low Interest</p>
          </div>
          <div>
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary mx-auto mb-2">
              <Zap className="h-5 w-5" />
            </div>
            <p className="text-xs text-muted-foreground">Fast Approval</p>
          </div>
          <div>
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary mx-auto mb-2">
              <Wallet className="h-5 w-5" />
            </div>
            <p className="text-xs text-muted-foreground">Flexible</p>
          </div>
        </div>
      </div>

      <Button className="w-full" onClick={() => toast.success("Loan application submitted!")}>
        Apply Now
      </Button>
    </div>
  )
}
