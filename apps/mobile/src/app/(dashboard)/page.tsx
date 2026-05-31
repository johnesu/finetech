"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useWalletStore } from "@/store/wallet-store"
import { BalanceCard } from "@/components/ui/balance-card"
import { TransactionRow } from "@/components/ui/transaction-row"
import { ServicesGrid } from "@/components/ui/services-grid"
import { ReferralBanner } from "@/components/ui/referral-banner"
import { DashboardSkeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"
import { ErrorState } from "@/components/ui/error-state"
import { ArrowUpRight, SendHorizontal, MessageCircle, Headphones } from "lucide-react"
import { toast } from "sonner"
import type { Transaction } from "@/types/transaction"
import type { WalletBalance } from "@/types/wallet"

const mockTransactions: Transaction[] = [
  {
    id: "1", walletId: "w1", type: "debit", amount: 25000, fee: 50, currency: "NGN",
    status: "completed", category: "transfer", description: "Transfer to Chisom Okonkwo",
    reference: "TRF001", recipientName: "Chisom Okonkwo", recipientAccount: "0123456789",
    createdAt: new Date(Date.now() - 120000).toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: "2", walletId: "w1", type: "credit", amount: 150000, fee: 0, currency: "NGN",
    status: "completed", category: "transfer", description: "Salary Credit",
    reference: "SAL001", senderName: "Acme Corp", senderAccount: "9876543210",
    createdAt: new Date(Date.now() - 3600000).toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: "3", walletId: "w1", type: "debit", amount: 5000, fee: 20, currency: "NGN",
    status: "completed", category: "airtime", description: "Airtime Top-up",
    reference: "AIR002",
    createdAt: new Date(Date.now() - 7200000).toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: "4", walletId: "w1", type: "debit", amount: 35000, fee: 100, currency: "NGN",
    status: "pending", category: "payment", description: "Internet Subscription",
    reference: "NET003",
    createdAt: new Date(Date.now() - 86400000).toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: "5", walletId: "w1", type: "credit", amount: 20000, fee: 0, currency: "NGN",
    status: "completed", category: "refund", description: "Refund - Order cancelled",
    reference: "REF004",
    createdAt: new Date(Date.now() - 172800000).toISOString(), updatedAt: new Date().toISOString(),
  },
]

export default function DashboardPage() {
  const router = useRouter()
  const { setBalance, setTransactions, error } = useWalletStore()
  const [isLoading, setIsLoading] = React.useState(true)
  const [mockBalance] = React.useState<WalletBalance>({
    available: 1245800.50,
    ledger: 1250000,
    pending: 4200,
    currency: "NGN",
  })

  React.useEffect(() => {
    const loadData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1200))
      setBalance(mockBalance)
      setTransactions(mockTransactions)
      setIsLoading(false)
    }
    loadData()
  }, [setBalance, setTransactions, mockBalance])

  if (isLoading) return <DashboardSkeleton />
  if (error) return <ErrorState onRetry={() => setIsLoading(true)} />

  return (
    <div className="px-4 pt-4 space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-success text-white font-bold text-sm">
            FP
          </div>
          <span className="text-xl font-bold text-foreground">FinPay</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => toast.info("No new messages")}
            className="touch-target text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Messages"
          >
            <MessageCircle className="h-5 w-5" />
          </button>
          <button
            onClick={() => toast.info("Contact support via email@finpay.com or call 01-234-5678")}
            className="touch-target text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Support"
          >
            <Headphones className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div>
        <BalanceCard
          balance={mockBalance.available}
          accountNumber="0123456789"
          bankName="FinPay Bank"
        />
      </div>

      <div>
        <ServicesGrid />
      </div>

      <div>
        <ReferralBanner />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Recent Transactions</h2>
          <button
            onClick={() => router.push("/transactions")}
            className="text-sm font-medium text-success hover:underline touch-target flex items-center gap-1"
          >
            View All
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {mockTransactions.length > 0 ? (
          <div className="bg-card rounded-2xl border border-border/50 overflow-hidden">
            {mockTransactions.slice(0, 3).map((tx) => (
              <TransactionRow
                key={tx.id}
                transaction={tx}
                onClick={() => toast.info(`Transaction: ${tx.description}`)}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No transactions yet"
            description="Your transactions will appear here"
            action={
              <Button
                size="sm"
                variant="outline"
                icon={<SendHorizontal className="h-4 w-4" />}
                onClick={() => router.push("/send")}
              >
                Send Money
              </Button>
            }
          />
        )}
      </div>

      <div className="h-4" />
    </div>
  )
}
