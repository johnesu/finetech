export type TransactionType = "credit" | "debit"
export type TransactionStatus = "pending" | "completed" | "failed" | "reversed"
export type TransactionCategory =
  | "transfer"
  | "payment"
  | "topup"
  | "withdrawal"
  | "refund"
  | "fee"
  | "interest"
  | "bill"
  | "airtime"
  | "data"

export interface Transaction {
  id: string
  walletId: string
  type: TransactionType
  amount: number
  fee: number
  currency: string
  status: TransactionStatus
  category: TransactionCategory
  description: string
  reference: string
  senderName?: string
  recipientName?: string
  senderAccount?: string
  recipientAccount?: string
  senderBank?: string
  recipientBank?: string
  metadata?: Record<string, string>
  createdAt: string
  updatedAt: string
}

export interface TransactionFilters {
  type?: TransactionType
  status?: TransactionStatus
  category?: TransactionCategory
  startDate?: string
  endDate?: string
  minAmount?: number
  maxAmount?: number
  search?: string
}

export interface TransactionGroup {
  date: string
  transactions: Transaction[]
  totalIn: number
  totalOut: number
}
