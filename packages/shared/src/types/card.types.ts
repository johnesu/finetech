import { CardStatus, CardType, CardScheme, Currency } from './common.types';

export interface Card {
  id: string;
  userId: string;
  walletId: string;
  status: CardStatus;
  type: CardType;
  scheme: CardScheme;
  currency: Currency;
  lastFourDigits: string;
  expiryMonth: number;
  expiryYear: number;
  cardHolderName: string;
  brand: string;
  issuerCountry: string;
  isVirtual: boolean;
  isInternational: boolean;
  dailyLimit: number;
  monthlyLimit: number;
  singleTransactionLimit: number;
  spendingCategories?: string[];
  metadata?: Record<string, unknown>;
  issuedAt: string;
  activatedAt?: string;
  blockedAt?: string;
  blockedReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CardSensitive {
  id: string;
  cardNumber: string;
  cvv: string;
  pin?: string;
}

export interface CardTransaction {
  id: string;
  cardId: string;
  transactionId: string;
  amount: number;
  currency: Currency;
  merchantName: string;
  merchantCategory: string;
  merchantCountry: string;
  status: CardStatus;
  isOnline: boolean;
  isContactless: boolean;
  authorizationCode?: string;
  createdAt: string;
}

export interface CreateCardDto {
  walletId: string;
  type: CardType;
  scheme: CardScheme;
  currency: Currency;
  isInternational?: boolean;
}

export interface UpdateCardLimitsDto {
  dailyLimit?: number;
  monthlyLimit?: number;
  singleTransactionLimit?: number;
}

export interface CardLimit {
  cardId: string;
  dailyLimit: number;
  dailyUsed: number;
  dailyRemaining: number;
  monthlyLimit: number;
  monthlyUsed: number;
  monthlyRemaining: number;
  singleTransactionLimit: number;
}
