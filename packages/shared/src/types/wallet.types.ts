import { WalletStatus, WalletType, Currency } from './common.types';

export interface Wallet {
  id: string;
  userId: string;
  type: WalletType;
  status: WalletStatus;
  currency: Currency;
  balance: number;
  availableBalance: number;
  ledgerBalance: number;
  reservedBalance: number;
  accountNumber?: string;
  accountName?: string;
  bankName?: string;
  isDefault: boolean;
  metadata?: Record<string, unknown>;
  frozenAt?: string;
  frozenById?: string;
  frozenReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WalletBalance {
  walletId: string;
  currency: Currency;
  balance: number;
  availableBalance: number;
  ledgerBalance: number;
  reservedBalance: number;
}

export interface CreateWalletDto {
  userId: string;
  type: WalletType;
  currency: Currency;
  isDefault?: boolean;
  metadata?: Record<string, unknown>;
}

export interface WalletTransferDto {
  sourceWalletId: string;
  destinationWalletId: string;
  amount: number;
  description?: string;
  metadata?: Record<string, unknown>;
}

export interface FundWalletDto {
  walletId: string;
  amount: number;
  currency: Currency;
  reference?: string;
  metadata?: Record<string, unknown>;
}

export interface WithdrawWalletDto {
  walletId: string;
  amount: number;
  currency: Currency;
  destinationAccount: string;
  destinationBank: string;
  destinationBankCode?: string;
  metadata?: Record<string, unknown>;
}

export interface WalletStatement {
  walletId: string;
  currency: Currency;
  startBalance: number;
  endBalance: number;
  totalCredits: number;
  totalDebits: number;
  transactionCount: number;
  entries: WalletEntry[];
}

export interface WalletEntry {
  id: string;
  transactionId: string;
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  balanceBefore: number;
  balanceAfter: number;
  description: string;
  reference: string;
  createdAt: string;
}
