"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { TransactionRow } from "@/components/ui/transaction-row"
import { StatusBadge } from "@/components/ui/status-badge"
import { ListSkeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/ui/empty-state"
import { ErrorState } from "@/components/ui/error-state"
import { Input } from "@/components/ui/input"
import { BottomSheet } from "@/components/ui/bottom-sheet"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn, formatCurrency, formatDate } from "@/lib/utils"
import { Search, Filter, SlidersHorizontal, X, ArrowUpDown, Clock, CheckCircle2, XCircle } from "lucide-react"
import { toast } from "sonner"
import type { Transaction, TransactionType, TransactionStatus, TransactionCategory } from "@/types/transaction"

const mockAllTransactions: Transaction[] = [
  { id: "1", walletId: "w1", type: "debit", amount: 25000, fee: 50, currency: "NGN", status: "completed", category: "transfer", description: "Transfer to Chisom Okonkwo", reference: "TRF001", recipientName: "Chisom Okonkwo", recipientAccount: "0123456789", createdAt: new Date(Date.now() - 120000).toISOString(), updatedAt: new Date().toISOString() },
  { id: "2", walletId: "w1", type: "credit", amount: 150000, fee: 0, currency: "NGN", status: "completed", category: "transfer", description: "Salary Credit", reference: "SAL001", senderName: "Acme Corp", senderAccount: "9876543210", createdAt: new Date(Date.now() - 3600000).toISOString(), updatedAt: new Date().toISOString() },
  { id: "3", walletId: "w1", type: "debit", amount: 5000, fee: 20, currency: "NGN", status: "completed", category: "airtime", description: "Airtime Top-up - MTN", reference: "AIR002", createdAt: new Date(Date.now() - 7200000).toISOString(), updatedAt: new Date().toISOString() },
  { id: "4", walletId: "w1", type: "debit", amount: 35000, fee: 100, currency: "NGN", status: "pending", category: "payment", description: "Internet Subscription - Spectranet", reference: "NET003", createdAt: new Date(Date.now() - 86400000).toISOString(), updatedAt: new Date().toISOString() },
  { id: "5", walletId: "w1", type: "credit", amount: 20000, fee: 0, currency: "NGN", status: "completed", category: "refund", description: "Refund - Order cancelled", reference: "REF004", createdAt: new Date(Date.now() - 172800000).toISOString(), updatedAt: new Date().toISOString() },
  { id: "6", walletId: "w1", type: "debit", amount: 85000, fee: 200, currency: "NGN", status: "failed", category: "transfer", description: "Transfer to Fola Adeyemi", reference: "TRF005", recipientName: "Fola Adeyemi", createdAt: new Date(Date.now() - 259200000).toISOString(), updatedAt: new Date().toISOString() },
  { id: "7", walletId: "w1", type: "credit", amount: 50000, fee: 0, currency: "NGN", status: "completed", category: "topup", description: "Wallet Top-up", reference: "TOP006", senderName: "Self", createdAt: new Date(Date.now() - 345600000).toISOString(), updatedAt: new Date().toISOString() },
  { id: "8", walletId: "w1", type: "debit", amount: 12000, fee: 50, currency: "NGN", status: "completed", category: "bill", description: "DSTV Subscription", reference: "BIL007", createdAt: new Date(Date.now() - 432000000).toISOString(), updatedAt: new Date().toISOString() },
]

const typeFilters: { label: string; value: TransactionType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Incoming", value: "credit" },
  { label: "Outgoing", value: "debit" },
]

export default function TransactionsPage() {
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState(false)
  const [transactions, setTransactions] = React.useState<Transaction[]>([])
  const [searchQuery, setSearchQuery] = React.useState("")
  const [typeFilter, setTypeFilter] = React.useState<TransactionType | "all">("all")
  const [showFilters, setShowFilters] = React.useState(false)
  const [selectedTransaction, setSelectedTransaction] = React.useState<Transaction | null>(null)
  const [statusFilter, setStatusFilter] = React.useState<TransactionStatus | "all">("all")

  React.useEffect(() => {
    const load = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setTransactions(mockAllTransactions)
      setIsLoading(false)
    }
    load()
  }, [])

  const filtered = transactions.filter((tx) => {
    if (typeFilter !== "all" && tx.type !== typeFilter) return false
    if (statusFilter !== "all" && tx.status !== statusFilter) return false
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      return (
        tx.description.toLowerCase().includes(q) ||
        tx.reference.toLowerCase().includes(q) ||
        tx.recipientName?.toLowerCase().includes(q) ||
        tx.senderName?.toLowerCase().includes(q)
      )
    }
    return true
  })

  if (error) return <ErrorState onRetry={() => { setError(false); setIsLoading(true) }} />

  return (
    <div className="min-h-screen bg-background">
      <Header title="Transactions" showBack backFallbackRoute="/" />

      <div className="px-4 pt-4 space-y-4">
        <div className="flex gap-2">
          <div className="flex-1">
            <Input
              placeholder="Search transactions"
              leftIcon={<Search className="h-4 w-4" />}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFilters(true)}
            className="h-12 w-12 rounded-xl border border-border flex items-center justify-center hover:bg-muted transition-colors shrink-0"
          >
            <SlidersHorizontal className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {typeFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setTypeFilter(f.value)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all touch-target",
                typeFilter === f.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <ListSkeleton rows={6} />
        ) : filtered.length > 0 ? (
          <div className="space-y-1">
            {filtered.map((tx, i) => (
              <div
                key={tx.id}
              >
                <TransactionRow
                  transaction={tx}
                  onClick={() => setSelectedTransaction(tx)}
                />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No transactions found"
            description="No transactions match your search"
          />
        )}
      </div>

      {/* Filter Bottom Sheet */}
      <BottomSheet
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        title="Filter Transactions"
      >
        <div className="space-y-5">
          <div>
            <h4 className="text-sm font-medium mb-3">Status</h4>
            <div className="flex flex-wrap gap-2">
              {(["all", "completed", "pending", "failed"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all",
                    statusFilter === s
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={() => { setStatusFilter("all"); setTypeFilter("all"); setSearchQuery("") }}>
            Reset Filters
          </Button>
        </div>
      </BottomSheet>

      {/* Transaction Detail Bottom Sheet */}
      <BottomSheet
        isOpen={!!selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
        title="Transaction Details"
      >
        {selectedTransaction && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <div className={cn(
                "h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-3",
                selectedTransaction.type === "credit" ? "bg-success/10" : "bg-error/10"
              )}>
                <span className="text-2xl">{selectedTransaction.type === "credit" ? "💰" : "💸"}</span>
              </div>
              <p className={cn(
                "text-2xl font-bold",
                selectedTransaction.type === "credit" ? "text-success" : "text-foreground"
              )}>
                {selectedTransaction.type === "credit" ? "+" : "-"}
                {formatCurrency(selectedTransaction.amount)}
              </p>
              <p className="text-sm text-muted-foreground mt-1">{selectedTransaction.description}</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between py-2">
                <span className="text-sm text-muted-foreground">Status</span>
                <StatusBadge status={selectedTransaction.status} size="md" />
              </div>
              <div className="flex justify-between py-2">
                <span className="text-sm text-muted-foreground">Reference</span>
                <span className="text-sm font-mono">{selectedTransaction.reference}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-sm text-muted-foreground">Date</span>
                <span className="text-sm">{formatDate(selectedTransaction.createdAt, "long")}</span>
              </div>
              {selectedTransaction.recipientName && (
                <div className="flex justify-between py-2">
                  <span className="text-sm text-muted-foreground">Recipient</span>
                  <span className="text-sm font-medium">{selectedTransaction.recipientName}</span>
                </div>
              )}
              {selectedTransaction.senderName && (
                <div className="flex justify-between py-2">
                  <span className="text-sm text-muted-foreground">Sender</span>
                  <span className="text-sm font-medium">{selectedTransaction.senderName}</span>
                </div>
              )}
              {selectedTransaction.fee > 0 && (
                <div className="flex justify-between py-2">
                  <span className="text-sm text-muted-foreground">Fee</span>
                  <span className="text-sm">{formatCurrency(selectedTransaction.fee)}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </BottomSheet>

      <div className="h-4" />
    </div>
  )
}
