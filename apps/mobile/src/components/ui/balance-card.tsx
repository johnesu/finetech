"use client"

import * as React from "react"
import { cn, formatCurrency } from "@/lib/utils"
import { Eye, EyeOff, Plus, ArrowUpRight, ArrowDownLeft, Smartphone, Wifi } from "lucide-react"
import { useRouter } from "next/navigation"
import { useUIStore } from "@/store/ui-store"

interface BalanceCardProps {
  balance: number
  currency?: string
  accountNumber?: string
  bankName?: string
  className?: string
}

const quickActions = [
  { icon: <Plus className="h-5 w-5" />, label: "Add Money", action: "/topup" },
  { icon: <ArrowUpRight className="h-5 w-5" />, label: "Transfer", action: "/send" },
  { icon: <ArrowDownLeft className="h-5 w-5" />, label: "Withdraw", action: "/send" },
  { icon: <Smartphone className="h-5 w-5" />, label: "Airtime", action: "/airtime" },
  { icon: <Wifi className="h-5 w-5" />, label: "Data", action: "/data" },
]

export function BalanceCard({
  balance,
  currency = "NGN",
  accountNumber,
  bankName,
  className,
}: BalanceCardProps) {
  const { isBalanceVisible, toggleBalance } = useUIStore()
  const router = useRouter()

  const handleAction = (action: string) => {
    router.push(action)
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl p-5 gradient-card text-white shadow-lg",
        className
      )}
    >
      <div className="absolute -top-6 -right-6 h-24 w-24 rounded-full bg-white/5" />
      <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-white/5" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-1">
          <p className="text-sm text-white/80 font-medium">Total Balance</p>
          <button
            onClick={toggleBalance}
            className="touch-target flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
            aria-label={isBalanceVisible ? "Hide balance" : "Show balance"}
          >
            {isBalanceVisible ? (
              <EyeOff className="h-4 w-4 text-white/70" />
            ) : (
              <Eye className="h-4 w-4 text-white/70" />
            )}
          </button>
        </div>

        <p className="text-3xl font-bold tracking-tight mt-1">
          {isBalanceVisible ? formatCurrency(balance, currency) : "******"}
        </p>

        {accountNumber && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
            <div>
              <p className="text-xs text-white/60">Account Number</p>
              <p className="text-sm font-medium text-white">
                {isBalanceVisible ? accountNumber : "******"}
              </p>
            </div>
            {bankName && (
              <div className="text-right">
                <p className="text-xs text-white/60">Bank</p>
                <p className="text-sm font-medium text-white">{bankName}</p>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-5 gap-3 mt-5">
          {quickActions.map((item) => (
            <button
              key={item.label}
              onClick={() => handleAction(item.action)}
              className="flex flex-col items-center gap-1.5 touch-target"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-white/20 text-white backdrop-blur-sm">
                {item.icon}
              </div>
              <span className="text-[11px] text-white/90 font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
