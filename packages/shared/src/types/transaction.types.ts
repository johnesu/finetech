import {
  TransactionStatus,
  TransactionType,
  Currency,
  FeeType,
} from './common.types';

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  status: TransactionStatus;
  amount: number;
  fee: number;
  totalAmount: number;
  currency: Currency;
  sourceCurrency?: Currency;
  targetCurrency?: Currency;
  exchangeRate?: number;
  description?: string;
  reference: string;
  provider?: string;
  providerReference?: string;
  senderId?: string;
  recipientId?: string;
  sourceWalletId?: string;
  destinationWalletId?: string;
  sourceAccount?: string;
  destinationAccount?: string;
  destinationBank?: string;
  destinationBankCode?: string;
  metadata?: Record<string, unknown>;
  failureReason?: string;
  approvedById?: string;
  approvedAt?: string;
  reversedById?: string;
  reversedAt?: string;
  reversalReason?: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TransactionFee {
  id: string;
  transactionId: string;
  type: FeeType;
  amount: number;
  percentage?: number;
  currency: Currency;
  description: string;
}

export interface CreateTransactionDto {
  type: TransactionType;
  amount: number;
  currency: Currency;
  description?: string;
  sourceWalletId?: string;
  destinationWalletId?: string;
  destinationAccount?: string;
  destinationBank?: string;
  destinationBankCode?: string;
  recipientId?: string;
  metadata?: Record<string, unknown>;
}

export interface TransactionFilter {
  userId?: string;
  type?: TransactionType;
  status?: TransactionStatus;
  currency?: Currency;
  startDate?: string;
  endDate?: string;
  minAmount?: number;
  maxAmount?: number;
  reference?: string;
  search?: string;
}

export interface TransactionSummary {
  totalCount: number;
  totalAmount: number;
  totalFees: number;
  completedCount: number;
  failedCount: number;
  pendingCount: number;
  byType: Record<TransactionType, { count: number; amount: number }>;
  byCurrency: Record<Currency, { count: number; amount: number }>;
}
