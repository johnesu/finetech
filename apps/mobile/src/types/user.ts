export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone: string
  dateOfBirth?: string
  address?: Address
  avatar?: string
  isKycVerified: boolean
  kycLevel: "none" | "pending" | "basic" | "advanced"
  twoFactorEnabled: boolean
  biometricEnabled: boolean
  notificationPreferences: NotificationPreferences
  linkedAccounts: LinkedAccount[]
  createdAt: string
  updatedAt: string
}

export interface Address {
  street: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface NotificationPreferences {
  pushEnabled: boolean
  emailEnabled: boolean
  smsEnabled: boolean
  transactionAlerts: boolean
  marketingEmails: boolean
  securityAlerts: boolean
}

export interface LinkedAccount {
  id: string
  bankName: string
  accountNumber: string
  accountName: string
  bankCode: string
  isVerified: boolean
  isDefault: boolean
}
