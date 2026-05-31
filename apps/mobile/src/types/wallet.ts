export interface Wallet {
  id: string
  userId: string
  balance: number
  currency: string
  accountNumber: string
  bankName: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface WalletBalance {
  available: number
  ledger: number
  pending: number
  currency: string
}

export interface FundingSource {
  id: string
  type: "bank" | "card" | "wallet"
  label: string
  lastFour?: string
  isDefault: boolean
  icon?: string
}
