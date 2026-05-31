export const APP_NAME = "FinPay"
export const APP_VERSION = "1.0.0"

export const CURRENCY = {
  code: "NGN",
  symbol: "₦",
  name: "Nigerian Naira",
}

export const PAGES = {
  splash: "/",
  login: "/auth/login",
  register: "/auth/register",
  verifyOtp: "/auth/verify-otp",
  forgotPassword: "/auth/forgot-password",
  resetPassword: "/auth/reset-password",
  dashboard: "/",
  send: "/send",
  transactions: "/transactions",
  cards: "/cards",
  analytics: "/analytics",
  profile: "/profile",
} as const

export const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    verifyOtp: "/auth/verify-otp",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    refreshToken: "/auth/refresh",
    logout: "/auth/logout",
    biometric: "/auth/biometric",
  },
  user: {
    profile: "/user/profile",
    updateProfile: "/user/profile",
    changePassword: "/user/change-password",
    updatePreferences: "/user/preferences",
  },
  wallet: {
    balance: "/wallet/balance",
    transactions: "/wallet/transactions",
    fundingSources: "/wallet/funding-sources",
  },
  transfer: {
    send: "/transfer/send",
    beneficiaries: "/transfer/beneficiaries",
    banks: "/transfer/banks",
    verifyAccount: "/transfer/verify-account",
  },
  card: {
    list: "/cards",
    details: "/cards",
    freeze: "/cards/freeze",
    spendingLimit: "/cards/spending-limit",
    settings: "/cards/settings",
  },
  analytics: {
    spending: "/analytics/spending",
    trends: "/analytics/trends",
    insights: "/analytics/insights",
    export: "/analytics/export",
  },
  notification: {
    list: "/notifications",
    markRead: "/notifications/read",
    preferences: "/notifications/preferences",
  },
} as const

export const QUERY_KEYS = {
  user: ["user"] as const,
  wallet: ["wallet"] as const,
  balance: ["wallet", "balance"] as const,
  transactions: ["transactions"] as const,
  transactionDetail: (id: string) => ["transactions", id] as const,
  cards: ["cards"] as const,
  cardDetail: (id: string) => ["cards", id] as const,
  beneficiaries: ["beneficiaries"] as const,
  banks: ["banks"] as const,
  notifications: ["notifications"] as const,
  analytics: {
    spending: ["analytics", "spending"] as const,
    trends: ["analytics", "trends"] as const,
    insights: ["analytics", "insights"] as const,
  },
} as const

export const MIN_TOUCH_TARGET = 44

export const TRANSACTION_LIMITS = {
  dailyTransfer: 1000000,
  singleTransfer: 500000,
  dailyWithdrawal: 500000,
} as const

export const KYC_LIMITS = {
  none: { dailyTransfer: 50000, balance: 500000 },
  basic: { dailyTransfer: 500000, balance: 5000000 },
  advanced: { dailyTransfer: 5000000, balance: 0 },
} as const

export const COLORS = {
  primary: "#2563eb",
  success: "#16a34a",
  warning: "#ea580c",
  error: "#dc2626",
} as const
