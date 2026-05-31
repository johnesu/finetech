import { create } from "zustand"
import type { WalletBalance } from "@/types/wallet"
import type { Transaction, TransactionFilters } from "@/types/transaction"

interface WalletState {
  balance: WalletBalance | null
  transactions: Transaction[]
  filteredTransactions: Transaction[]
  filters: TransactionFilters
  isLoadingBalance: boolean
  isLoadingTransactions: boolean
  error: string | null
  setBalance: (balance: WalletBalance) => void
  setTransactions: (transactions: Transaction[]) => void
  setFilters: (filters: Partial<TransactionFilters>) => void
  resetFilters: () => void
  setLoadingBalance: (loading: boolean) => void
  setLoadingTransactions: (loading: boolean) => void
  setError: (error: string | null) => void
  addTransaction: (transaction: Transaction) => void
  updateTransaction: (id: string, updates: Partial<Transaction>) => void
}

const defaultFilters: TransactionFilters = {
  type: undefined,
  status: undefined,
  category: undefined,
  startDate: undefined,
  endDate: undefined,
  search: undefined,
}

export const useWalletStore = create<WalletState>()((set, get) => ({
  balance: null,
  transactions: [],
  filteredTransactions: [],
  filters: defaultFilters,
  isLoadingBalance: false,
  isLoadingTransactions: false,
  error: null,

  setBalance: (balance) => set({ balance }),

  setTransactions: (transactions) => {
    const { filters } = get()
    const filtered = applyFilters(transactions, filters)
    set({ transactions, filteredTransactions: filtered })
  },

  setFilters: (newFilters) => {
    const filters = { ...get().filters, ...newFilters }
    const filtered = applyFilters(get().transactions, filters)
    set({ filters, filteredTransactions: filtered })
  },

  resetFilters: () => set({ filters: defaultFilters, filteredTransactions: get().transactions }),

  setLoadingBalance: (isLoadingBalance) => set({ isLoadingBalance }),

  setLoadingTransactions: (isLoadingTransactions) => set({ isLoadingTransactions }),

  setError: (error) => set({ error }),

  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [transaction, ...state.transactions],
      filteredTransactions: [transaction, ...state.filteredTransactions],
    })),

  updateTransaction: (id, updates) =>
    set((state) => ({
      transactions: state.transactions.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      filteredTransactions: state.filteredTransactions.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      ),
    })),
}))

function applyFilters(transactions: Transaction[], filters: TransactionFilters): Transaction[] {
  return transactions.filter((t) => {
    if (filters.type && t.type !== filters.type) return false
    if (filters.status && t.status !== filters.status) return false
    if (filters.category && t.category !== filters.category) return false
    if (filters.startDate && new Date(t.createdAt) < new Date(filters.startDate)) return false
    if (filters.endDate && new Date(t.createdAt) > new Date(filters.endDate)) return false
    if (filters.minAmount && t.amount < filters.minAmount) return false
    if (filters.maxAmount && t.amount > filters.maxAmount) return false
    if (filters.search) {
      const search = filters.search.toLowerCase()
      return (
        t.description.toLowerCase().includes(search) ||
        t.reference.toLowerCase().includes(search) ||
        t.senderName?.toLowerCase().includes(search) ||
        t.recipientName?.toLowerCase().includes(search)
      )
    }
    return true
  })
}
