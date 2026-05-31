export interface TransactionEvent {
  transactionId: string;
  reference: string;
  type: string;
  status: string;
  amount: number;
  userId: string;
  walletId: string;
  timestamp: Date;
}

export interface TransactionSummary {
  totalTransactions: number;
  totalVolume: number;
  totalFees: number;
  byType: Record<string, { count: number; volume: number }>;
  byStatus: Record<string, number>;
}
