export type CardStatus = "active" | "frozen" | "expired" | "cancelled"
export type CardType = "virtual" | "physical"
export type CardBrand = "visa" | "mastercard" | "verve"

export interface Card {
  id: string
  userId: string
  type: CardType
  brand: CardBrand
  lastFour: string
  expiryMonth: string
  expiryYear: string
  cardholderName: string
  status: CardStatus
  isDefault: boolean
  spendingLimit: number
  dailySpent: number
  monthlySpent: number
  currency: string
  createdAt: string
}

export interface CardSettings {
  freezeCard: boolean
  spendingLimit: number
  onlineTransaction: boolean
  atmWithdrawal: boolean
  internationalPayment: boolean
  contactlessPayment: boolean
}
