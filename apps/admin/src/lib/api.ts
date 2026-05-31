import type {
  User,
  Transaction,
  KYCApplication,
  Role,
  Notification,
  AuditLog,
  FinancialMetrics,
  SystemHealth,
  StatCardData,
  ActivityEvent,
  ChartDataPoint,
} from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : null;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options?.headers,
  };
  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export const api = {
  // Dashboard
  getStats: () =>
    Promise.resolve<StatCardData[]>([
      { title: "Total Users", value: "284,503", change: 12.5, changeLabel: "vs last month", icon: "Users" },
      { title: "Total Accounts", value: "412,890", change: 8.2, changeLabel: "vs last month", icon: "Building2" },
      { title: "Total Transactions", value: "1,892,450", change: 23.1, changeLabel: "vs last month", icon: "ArrowLeftRight" },
      { title: "Revenue", value: "$4,892,300", change: 18.7, changeLabel: "vs last month", icon: "TrendingUp" },
    ]),
  getRevenueChart: () =>
    Promise.resolve<ChartDataPoint[]>([
      { name: "Jan", value: 320000, secondary: 280000 },
      { name: "Feb", value: 410000, secondary: 300000 },
      { name: "Mar", value: 380000, secondary: 350000 },
      { name: "Apr", value: 520000, secondary: 380000 },
      { name: "May", value: 480000, secondary: 420000 },
      { name: "Jun", value: 610000, secondary: 450000 },
      { name: "Jul", value: 590000, secondary: 500000 },
      { name: "Aug", value: 720000, secondary: 540000 },
      { name: "Sep", value: 680000, secondary: 580000 },
      { name: "Oct", value: 810000, secondary: 610000 },
      { name: "Nov", value: 760000, secondary: 650000 },
      { name: "Dec", value: 940000, secondary: 700000 },
    ]),
  getActivityFeed: () =>
    Promise.resolve<ActivityEvent[]>([
      { id: "1", type: "user", message: "New user registration: john@example.com", timestamp: "2026-05-22T10:30:00Z", severity: "info" },
      { id: "2", type: "transaction", message: "Large withdrawal flagged: $50,000", timestamp: "2026-05-22T10:15:00Z", severity: "warning" },
      { id: "3", type: "kyc", message: "KYC document approved for acme_corp", timestamp: "2026-05-22T09:45:00Z", severity: "info" },
      { id: "4", type: "security", message: "Failed login attempt detected (IP: 192.168.1.1)", timestamp: "2026-05-22T09:20:00Z", severity: "error" },
      { id: "5", type: "system", message: "Payment gateway latency spike resolved", timestamp: "2026-05-22T08:50:00Z", severity: "warning" },
      { id: "6", type: "user", message: "Account suspended: user123 (TOS violation)", timestamp: "2026-05-22T08:30:00Z", severity: "warning" },
      { id: "7", type: "transaction", message: "Batch payout completed: $120,000", timestamp: "2026-05-22T08:00:00Z", severity: "info" },
    ]),

  // Users
  getUsers: (params?: Record<string, string>) =>
    Promise.resolve<{ data: User[]; total: number }>({
      data: Array.from({ length: 50 }, (_, i) => ({
        id: `USR-${(1000 + i).toString()}`,
        email: `user${1000 + i}@example.com`,
        name: `User ${1000 + i}`,
        status: ["active", "active", "active", "suspended", "pending_verification", "banned"][i % 6] as User["status"],
        kycStatus: ["verified", "verified", "pending", "rejected", "in_review", "expired"][i % 6] as User["kycStatus"],
        role: ["admin", "user", "user", "moderator", "user", "support"][i % 6],
        createdAt: new Date(2026, 0, 1 + i).toISOString(),
        lastLogin: new Date(2026, 4, 1 + (i % 30)).toISOString(),
        totalTransactions: Math.floor(Math.random() * 500),
        totalVolume: Math.random() * 100000,
        country: ["US", "UK", "DE", "FR", "JP", "SG"][i % 6],
      })),
      total: 50,
    }),
  getUserById: (id: string) => request<User>(`/users/${id}`),
  updateUserStatus: (id: string, status: string) =>
    request<User>(`/users/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  // Transactions
  getTransactions: (params?: Record<string, string>) =>
    Promise.resolve<{ data: Transaction[]; total: number }>({
      data: Array.from({ length: 50 }, (_, i) => ({
        id: `TXN-${(10000 + i).toString()}`,
        reference: `REF-${(80000 + i).toString()}`,
        userId: `USR-${(1000 + i).toString()}`,
        userName: `User ${1000 + i}`,
        type: ["deposit", "withdrawal", "transfer", "payment", "refund", "fee"][i % 6] as Transaction["type"],
        amount: Math.random() * 50000,
        fee: Math.random() * 500,
        status: ["completed", "pending", "failed", "refunded", "cancelled", "flagged"][i % 6] as Transaction["status"],
        description: `Transaction ${i + 1}`,
        createdAt: new Date(2026, 4, 1 + i).toISOString(),
        updatedAt: new Date(2026, 4, 1 + i).toISOString(),
        isFlagged: i % 8 === 0,
        flagReason: i % 8 === 0 ? "Large amount flagged for review" : undefined,
        paymentMethod: ["card", "wire", "crypto", "ach"][i % 4],
        currency: "USD",
      })),
      total: 50,
    }),

  // Financial
  getFinancialMetrics: () =>
    Promise.resolve<FinancialMetrics>({
      totalRevenue: 4892300,
      totalPayouts: 2340000,
      totalFees: 345000,
      pendingSettlements: 890000,
      revenueGrowth: 18.7,
      payoutGrowth: 12.3,
    }),

  // KYC
  getKYCApplications: (params?: Record<string, string>) =>
    Promise.resolve<{ data: KYCApplication[]; total: number }>({
      data: Array.from({ length: 25 }, (_, i) => ({
        id: `KYC-${(500 + i).toString()}`,
        userId: `USR-${(1000 + i).toString()}`,
        userName: `User ${1000 + i}`,
        userEmail: `user${1000 + i}@example.com`,
        status: ["pending", "verified", "rejected", "in_review", "expired"][i % 5] as KYCApplication["status"],
        type: i % 3 === 0 ? "business" : "individual",
        documentType: ["passport", "drivers_license", "national_id", "utility_bill", "bank_statement"][i % 5] as KYCApplication["documentType"],
        documentUrl: "/documents/sample.pdf",
        submittedAt: new Date(2026, 4, 1 + i).toISOString(),
        notes: i % 4 === 0 ? "Document needs clearer photo" : undefined,
      })),
      total: 25,
    }),
  approveKYC: (id: string) => request(`/kyc/${id}/approve`, { method: "POST" }),
  rejectKYC: (id: string, reason: string) =>
    request(`/kyc/${id}/reject`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    }),

  // Reports
  getUserGrowth: () =>
    Promise.resolve<ChartDataPoint[]>([
      { name: "Jan", value: 12000 },
      { name: "Feb", value: 15000 },
      { name: "Mar", value: 18000 },
      { name: "Apr", value: 22000 },
      { name: "May", value: 25000 },
      { name: "Jun", value: 28000 },
      { name: "Jul", value: 32000 },
      { name: "Aug", value: 35000 },
      { name: "Sep", value: 38000 },
      { name: "Oct", value: 42000 },
      { name: "Nov", value: 45000 },
      { name: "Dec", value: 50000 },
    ]),
  getTransactionTrend: () =>
    Promise.resolve<ChartDataPoint[]>([
      { name: "Jan", value: 80000, secondary: 65000 },
      { name: "Feb", value: 95000, secondary: 72000 },
      { name: "Mar", value: 88000, secondary: 80000 },
      { name: "Apr", value: 110000, secondary: 85000 },
      { name: "May", value: 105000, secondary: 90000 },
      { name: "Jun", value: 130000, secondary: 95000 },
      { name: "Jul", value: 125000, secondary: 100000 },
      { name: "Aug", value: 150000, secondary: 110000 },
      { name: "Sep", value: 140000, secondary: 120000 },
      { name: "Oct", value: 165000, secondary: 130000 },
      { name: "Nov", value: 155000, secondary: 140000 },
      { name: "Dec", value: 190000, secondary: 150000 },
    ]),

  // Monitoring
  getSystemHealth: () =>
    Promise.resolve<SystemHealth>({
      api: "healthy",
      database: "healthy",
      paymentGateway: "degraded",
      redis: "healthy",
      uptime: 99.97,
      lastChecked: new Date().toISOString(),
    }),

  // Roles
  getRoles: () =>
    Promise.resolve<Role[]>([
      {
        id: "1", name: "Super Admin", description: "Full system access",
        permissions: [
          { id: "p1", resource: "users", actions: { create: true, read: true, update: true, delete: true } },
          { id: "p2", resource: "transactions", actions: { create: true, read: true, update: true, delete: true } },
          { id: "p3", resource: "kyc", actions: { create: true, read: true, update: true, delete: true } },
          { id: "p4", resource: "roles", actions: { create: true, read: true, update: true, delete: true } },
          { id: "p5", resource: "reports", actions: { create: true, read: true, update: true, delete: true } },
          { id: "p6", resource: "settings", actions: { create: true, read: true, update: true, delete: true } },
        ],
        userCount: 3, createdAt: "2025-01-01",
      },
      {
        id: "2", name: "Admin", description: "Administrative access",
        permissions: [
          { id: "p7", resource: "users", actions: { create: true, read: true, update: true, delete: false } },
          { id: "p8", resource: "transactions", actions: { create: true, read: true, update: true, delete: false } },
          { id: "p9", resource: "kyc", actions: { create: false, read: true, update: true, delete: false } },
          { id: "p10", resource: "roles", actions: { create: false, read: true, update: false, delete: false } },
          { id: "p11", resource: "reports", actions: { create: true, read: true, update: false, delete: false } },
          { id: "p12", resource: "settings", actions: { create: false, read: true, update: true, delete: false } },
        ],
        userCount: 12, createdAt: "2025-01-15",
      },
      {
        id: "3", name: "Moderator", description: "Content moderation access",
        permissions: [
          { id: "p13", resource: "users", actions: { create: false, read: true, update: true, delete: false } },
          { id: "p14", resource: "transactions", actions: { create: false, read: true, update: false, delete: false } },
          { id: "p15", resource: "kyc", actions: { create: false, read: true, update: true, delete: false } },
          { id: "p16", resource: "roles", actions: { create: false, read: false, update: false, delete: false } },
          { id: "p17", resource: "reports", actions: { create: false, read: true, update: false, delete: false } },
          { id: "p18", resource: "settings", actions: { create: false, read: false, update: false, delete: false } },
        ],
        userCount: 25, createdAt: "2025-02-01",
      },
      {
        id: "4", name: "Support", description: "Customer support access",
        permissions: [
          { id: "p19", resource: "users", actions: { create: false, read: true, update: true, delete: false } },
          { id: "p20", resource: "transactions", actions: { create: false, read: true, update: false, delete: false } },
          { id: "p21", resource: "kyc", actions: { create: false, read: true, update: false, delete: false } },
          { id: "p22", resource: "roles", actions: { create: false, read: false, update: false, delete: false } },
          { id: "p23", resource: "reports", actions: { create: false, read: true, update: false, delete: false } },
          { id: "p24", resource: "settings", actions: { create: false, read: false, update: false, delete: false } },
        ],
        userCount: 40, createdAt: "2025-03-01",
      },
    ]),

  // Notifications
  getNotifications: () =>
    Promise.resolve<Notification[]>([
      { id: "1", type: "security", title: "Multiple failed login attempts", message: "User admin@fintech.com had 5 failed login attempts from IP 203.0.113.42", isRead: false, createdAt: new Date().toISOString(), priority: "critical" },
      { id: "2", type: "suspicious", title: "Unusual withdrawal pattern", message: "Account USR-1024 showing unusual withdrawal pattern - 3 large withdrawals in 1 hour", isRead: false, createdAt: new Date(Date.now() - 3600000).toISOString(), priority: "high" },
      { id: "3", type: "payment_failed", title: "Recurring payment failed", message: "Monthly subscription payment failed for 15 users due to card expiration", isRead: false, createdAt: new Date(Date.now() - 7200000).toISOString(), priority: "medium" },
      { id: "4", type: "system", title: "Payment gateway degraded", message: "Payment gateway response time increased to 2.3s, monitoring active", isRead: true, createdAt: new Date(Date.now() - 14400000).toISOString(), priority: "high" },
      { id: "5", type: "kyc", title: "KYC verification pending", message: "25 KYC applications awaiting review, oldest is 48 hours old", isRead: true, createdAt: new Date(Date.now() - 28800000).toISOString(), priority: "medium" },
      { id: "6", type: "security", title: "New device login detected", message: "User USR-2048 logged in from new device (Chrome, Windows 11)", isRead: true, createdAt: new Date(Date.now() - 86400000).toISOString(), priority: "low" },
      { id: "7", type: "system", title: "Scheduled maintenance", message: "System maintenance scheduled for June 1, 2026 02:00-04:00 UTC", isRead: true, createdAt: new Date(Date.now() - 172800000).toISOString(), priority: "low" },
    ]),

  // Audit Logs
  getAuditLogs: (params?: Record<string, string>) =>
    Promise.resolve<{ data: AuditLog[]; total: number }>({
      data: Array.from({ length: 50 }, (_, i) => ({
        id: `AUD-${(2000 + i).toString()}`,
        adminId: `ADM-${(100 + (i % 10)).toString()}`,
        adminName: ["Alice Admin", "Bob Manager", "Charlie Moderator", "Diana Support", "Eve Finance"][i % 5],
        action: ["user.login", "user.update", "transaction.refund", "kyc.approve", "role.update", "user.suspend", "transaction.flag", "kyc.reject"][i % 8],
        resource: ["User", "Transaction", "KYC Application", "Role", "Settings"][i % 5],
        resourceId: `RES-${(3000 + i).toString()}`,
        details: `Performed ${["user.login", "user.update", "transaction.refund", "kyc.approve", "role.update", "user.suspend", "transaction.flag", "kyc.reject"][i % 8]} on ${["User", "Transaction", "KYC Application", "Role", "Settings"][i % 5]} ${`RES-${(3000 + i).toString()}`}`,
        ipAddress: `192.168.1.${(i % 255) + 1}`,
        createdAt: new Date(2026, 4, 22, 0, 0, 0, -i * 3600000).toISOString(),
      })),
      total: 50,
    }),
};
