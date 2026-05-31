export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  status: "active" | "suspended" | "banned" | "pending_verification";
  kycStatus: "pending" | "verified" | "rejected" | "in_review" | "expired";
  role: string;
  createdAt: string;
  lastLogin: string;
  totalTransactions: number;
  totalVolume: number;
  country: string;
  phone?: string;
}

export interface Transaction {
  id: string;
  reference: string;
  userId: string;
  userName: string;
  type: "deposit" | "withdrawal" | "transfer" | "payment" | "refund" | "fee";
  amount: number;
  fee: number;
  status: "pending" | "completed" | "failed" | "refunded" | "cancelled" | "flagged";
  description: string;
  createdAt: string;
  updatedAt: string;
  isFlagged: boolean;
  flagReason?: string;
  paymentMethod: string;
  currency: string;
}

export interface KYCApplication {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  status: "pending" | "verified" | "rejected" | "in_review" | "expired";
  type: "individual" | "business";
  documentType: "passport" | "drivers_license" | "national_id" | "utility_bill" | "bank_statement";
  documentUrl: string;
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  notes?: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  userCount: number;
  createdAt: string;
}

export interface Permission {
  id: string;
  resource: string;
  actions: {
    create: boolean;
    read: boolean;
    update: boolean;
    delete: boolean;
  };
}

export interface Notification {
  id: string;
  type: "security" | "suspicious" | "payment_failed" | "system" | "kyc";
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  userId?: string;
  priority: "low" | "medium" | "high" | "critical";
}

export interface AuditLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  resource: string;
  resourceId: string;
  details: string;
  ipAddress: string;
  createdAt: string;
}

export interface FinancialMetrics {
  totalRevenue: number;
  totalPayouts: number;
  totalFees: number;
  pendingSettlements: number;
  revenueGrowth: number;
  payoutGrowth: number;
}

export interface SystemHealth {
  api: "healthy" | "degraded" | "down";
  database: "healthy" | "degraded" | "down";
  paymentGateway: "healthy" | "degraded" | "down";
  redis: "healthy" | "degraded" | "down";
  uptime: number;
  lastChecked: string;
}

export interface StatCardData {
  title: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  secondary?: number;
}

export interface ActivityEvent {
  id: string;
  type: "user" | "transaction" | "kyc" | "system" | "security";
  message: string;
  timestamp: string;
  userId?: string;
  severity?: "info" | "warning" | "error";
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface FilterState {
  search: string;
  status?: string;
  type?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}
