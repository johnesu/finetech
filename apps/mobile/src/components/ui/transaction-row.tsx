"use client"

import { cn, formatCurrency, formatDate } from "@/lib/utils"
import type { Transaction } from "@/types/transaction"
import { ArrowUpRight, ArrowDownLeft, Smartphone, Receipt, RefreshCw, Banknote, Percent } from "lucide-react"
import { StatusBadge } from "./status-badge"

interface TransactionRowProps {
  transaction: Transaction
  onClick?: () => void
  className?: string
}

export function TransactionRow({ transaction, onClick, className }: TransactionRowProps) {
  const isCredit = transaction.type === "credit"

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 w-full py-3 px-1 rounded-xl hover:bg-muted/50 transition-colors text-left touch-target",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center h-10 w-10 rounded-xl shrink-0",
          isCredit
            ? "bg-success/10 text-success"
            : "bg-error/10 text-error"
        )}
      >
        {isCredit ? (
          <ArrowDownLeft className="h-5 w-5" />
        ) : (
          <ArrowUpRight className="h-5 w-5" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {transaction.description}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-muted-foreground">
            {formatDate(transaction.createdAt)}
          </span>
          {transaction.status !== "completed" && (
            <StatusBadge status={transaction.status} size="sm" />
          )}
        </div>
      </div>
      <div className="text-right shrink-0">
        <p
          className={cn(
            "text-sm font-semibold",
            isCredit ? "text-success" : "text-foreground"
          )}
        >
          {isCredit ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </p>
      </div>
    </button>
  )
}
