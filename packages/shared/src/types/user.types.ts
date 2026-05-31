import { UserStatus, AuthProvider, KycStatus, KycLevel, Currency } from './common.types';

export interface User {
  id: string;
  email: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  status: UserStatus;
  authProvider: AuthProvider;
  emailVerified: boolean;
  phoneVerified: boolean;
  twoFactorEnabled: boolean;
  kycStatus: KycStatus;
  kycLevel: KycLevel;
  defaultCurrency: Currency;
  profileImageUrl?: string;
  referrerId?: string;
  metadata?: Record<string, unknown>;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  profileImageUrl?: string;
  dateOfBirth?: string;
  address?: Address;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface CreateUserDto {
  email: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  password: string;
  authProvider?: AuthProvider;
}

export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  defaultCurrency?: Currency;
  profileImageUrl?: string;
  metadata?: Record<string, unknown>;
}

export interface UserPreferences {
  userId: string;
  language: string;
  theme: 'light' | 'dark' | 'system';
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
    transactionAlerts: boolean;
    marketingEmails: boolean;
  };
  privacy: {
    showProfilePhoto: boolean;
    showTransactionHistory: boolean;
  };
}

export interface DeviceInfo {
  id: string;
  userId: string;
  deviceName: string;
  deviceType: string;
  os: string;
  browser: string;
  ipAddress: string;
  isTrusted: boolean;
  lastUsedAt: string;
  createdAt: string;
}
