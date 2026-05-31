"use client"

import * as React from "react"
import { Header } from "@/components/ui/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { TransactionRow } from "@/components/ui/transaction-row"
import { CardSkeleton, ListSkeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/ui/empty-state"
import { Switch } from "@/components/ui/switch"
import { cn, formatCurrency } from "@/lib/utils"
import { Plus, Snowflake, Settings, CreditCard, Eye, EyeOff, Sliders } from "lucide-react"
import * as Slider from "@radix-ui/react-slider"
import { toast } from "sonner"
import type { Card as CardType } from "@/types/card"
import type { Transaction } from "@/types/transaction"

const mockCards: CardType[] = [
  {
    id: "c1", userId: "u1", type: "virtual", brand: "visa", lastFour: "8842",
    expiryMonth: "12", expiryYear: "27", cardholderName: "John Doe",
    status: "active", isDefault: true, spendingLimit: 500000, dailySpent: 25000,
    monthlySpent: 145000, currency: "NGN", createdAt: new Date().toISOString(),
  },
  {
    id: "c2", userId: "u1", type: "virtual", brand: "mastercard", lastFour: "2217",
    expiryMonth: "08", expiryYear: "28", cardholderName: "John Doe",
    status: "frozen", isDefault: false, spendingLimit: 200000, dailySpent: 0,
    monthlySpent: 85000, currency: "NGN", createdAt: new Date().toISOString(),
  },
]

const mockCardTxns: Transaction[] = [
  { id: "ct1", walletId: "w1", type: "debit", amount: 15000, fee: 50, currency: "NGN", status: "completed", category: "payment", description: "Amazon.com", reference: "AMZ001", createdAt: new Date(Date.now() - 3600000).toISOString(), updatedAt: new Date().toISOString() },
  { id: "ct2", walletId: "w1", type: "debit", amount: 8500, fee: 20, currency: "NGN", status: "completed", category: "payment", description: "Netflix Subscription", reference: "NET001", createdAt: new Date(Date.now() - 86400000).toISOString(), updatedAt: new Date().toISOString() },
  { id: "ct3", walletId: "w1", type: "debit", amount: 45000, fee: 100, currency: "NGN", status: "pending", category: "payment", description: "Jumia Purchase", reference: "JUM001", createdAt: new Date(Date.now() - 172800000).toISOString(), updatedAt: new Date().toISOString() },
]

export default function CardsPage() {
  const [isLoading, setIsLoading] = React.useState(true)
  const [cards, setCards] = React.useState<CardType[]>([])
  const [selectedCard, setSelectedCard] = React.useState<CardType | null>(null)
  const [showCardNumber, setShowCardNumber] = React.useState(false)
  const [spendingLimit, setSpendingLimit] = React.useState(500000)

  React.useEffect(() => {
    const load = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setCards(mockCards)
      setSelectedCard(mockCards[0])
      setSpendingLimit(mockCards[0].spendingLimit)
      setIsLoading(false)
    }
    load()
  }, [])

  const toggleFreeze = (cardId: string) => {
    setCards((prev) =>
      prev.map((c) => {
        if (c.id === cardId) {
          const newStatus = c.status === "active" ? "frozen" : "active"
          toast.success(`Card ${newStatus === "active" ? "unfrozen" : "frozen"}`)
          return { ...c, status: newStatus as "active" | "frozen" }
        }
        return c
      })
    )
    if (selectedCard?.id === cardId) {
      setSelectedCard((prev) =>
        prev ? { ...prev, status: prev.status === "active" ? "frozen" : "active" } : null
      )
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header title="Cards" />
        <div className="px-4 pt-4 space-y-4">
          <CardSkeleton />
          <CardSkeleton />
          <ListSkeleton rows={3} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        title="Cards"
        showBack
        backFallbackRoute="/"
        rightAction={
          <button className="touch-target flex items-center justify-center rounded-xl hover:bg-muted transition-colors" onClick={() => toast.info("Create new card")}>
            <Plus className="h-5 w-5" />
          </button>
        }
      />

      <div className="px-4 pt-4 space-y-5">
        {/* Card List */}
        <div className="space-y-3">
          {cards.map((card, i) => (
            <div
              key={card.id}
              onClick={() => { setSelectedCard(card); setSpendingLimit(card.spendingLimit) }}
              className={cn(
                "relative overflow-hidden rounded-2xl p-5 cursor-pointer transition-all duration-200",
                card.status === "active"
                  ? "gradient-card text-white shadow-md"
                  : "bg-muted text-muted-foreground",
                selectedCard?.id === card.id && "ring-2 ring-primary ring-offset-2 ring-offset-background"
              )}
            >
              <div className="absolute -top-4 -right-4 h-20 w-20 rounded-full bg-white/5" />
              <div className="absolute -bottom-3 -left-3 h-14 w-14 rounded-full bg-white/5" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm opacity-80">
                      {card.status === "active" ? "Active" : "Frozen"}
                    </p>
                    <p className="text-2xl font-bold tracking-wider mt-1">
                      •••• {card.lastFour}
                    </p>
                  </div>
                  <CreditCard className={cn("h-8 w-8", card.status === "active" ? "text-white/60" : "text-muted-foreground/40")} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs opacity-60">{card.cardholderName}</p>
                    <p className="text-xs opacity-60 mt-0.5">
                      {card.expiryMonth}/{card.expiryYear}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleFreeze(card.id) }}
                      className={cn(
                        "touch-target flex items-center justify-center rounded-xl transition-colors h-9 w-9",
                        card.status === "active" ? "bg-white/20 hover:bg-white/30" : "bg-foreground/5 hover:bg-foreground/10"
                      )}
                    >
                      <Snowflake className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); toast.info("Card settings") }}
                      className={cn(
                        "touch-target flex items-center justify-center rounded-xl transition-colors h-9 w-9",
                        card.status === "active" ? "bg-white/20 hover:bg-white/30" : "bg-foreground/5 hover:bg-foreground/10"
                      )}
                    >
                      <Settings className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Card Settings */}
        {selectedCard && (
          <div
            className="space-y-4"
          >
            <Card>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "h-10 w-10 rounded-xl flex items-center justify-center",
                    selectedCard.status === "active" ? "bg-success/10 text-success" : "bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
                  )}>
                    <Snowflake className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Freeze Card</p>
                    <p className="text-xs text-muted-foreground">
                      {selectedCard.status === "active" ? "Card is active" : "Card is frozen"}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={selectedCard.status === "frozen"}
                  onCheckedChange={() => toggleFreeze(selectedCard.id)}
                />
              </div>
            </Card>

            <Card>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Sliders className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Spending Limit</p>
                      <p className="text-xs text-muted-foreground">
                        {formatCurrency(spendingLimit)} / month
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-primary">
                    ₦{((selectedCard.monthlySpent / spendingLimit) * 100).toFixed(0)}%
                  </p>
                </div>

                <div className="relative">
                  <Slider.Root
                    value={[spendingLimit]}
                    onValueChange={([val]) => setSpendingLimit(val)}
                    max={2000000}
                    step={50000}
                    className="relative flex items-center w-full h-5"
                  >
                    <Slider.Track className="relative h-2 flex-1 rounded-full bg-muted">
                      <Slider.Range className="absolute h-full rounded-full bg-primary" />
                    </Slider.Track>
                    <Slider.Thumb className="block h-5 w-5 rounded-full bg-primary shadow-md focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </Slider.Root>
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>₦0</span>
                    <span>₦2M</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Daily spent</span>
                  <span className="font-medium">{formatCurrency(selectedCard.dailySpent)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Monthly spent</span>
                  <span className="font-medium">{formatCurrency(selectedCard.monthlySpent)}</span>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  className="w-full"
                  onClick={() => toast.success("Spending limit updated")}
                >
                  Update Limit
                </Button>
              </div>
            </Card>

            {/* Card Transactions */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold">Card Transactions</h3>
              {mockCardTxns.length > 0 ? (
                <div className="space-y-1">
                  {mockCardTxns.map((tx) => (
                    <TransactionRow
                      key={tx.id}
                      transaction={tx}
                      onClick={() => toast.info(tx.description)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState title="No transactions" description="Card transactions will appear here" />
              )}
            </div>
          </div>
        )}

        <div className="h-4" />
      </div>
    </div>
  )
}
