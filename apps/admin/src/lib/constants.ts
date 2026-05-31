export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export const ROLES = {
  SUPER_ADMIN: "super_admin",
  ADMIN: "admin",
  MODERATOR: "moderator",
  SUPPORT: "support",
  FINANCE: "finance",
  ANALYST: "analyst",
} as const;

export const KYC_STATUS = {
  PENDING: "pending",
  VERIFIED: "verified",
  REJECTED: "rejected",
  IN_REVIEW: "in_review",
  EXPIRED: "expired",
} as const;

export const TRANSACTION_STATUS = {
  PENDING: "pending",
  COMPLETED: "completed",
  FAILED: "failed",
  REFUNDED: "refunded",
  CANCELLED: "cancelled",
  FLAGGED: "flagged",
} as const;

export const TRANSACTION_TYPES = {
  DEPOSIT: "deposit",
  WITHDRAWAL: "withdrawal",
  TRANSFER: "transfer",
  PAYMENT: "payment",
  REFUND: "refund",
  FEE: "fee",
} as const;

export const USER_STATUS = {
  ACTIVE: "active",
  SUSPENDED: "suspended",
  BANNED: "banned",
  PENDING_VERIFICATION: "pending_verification",
} as const;

export const NOTIFICATION_TYPES = {
  SECURITY: "security",
  SUSPICIOUS: "suspicious",
  PAYMENT_FAILED: "payment_failed",
  SYSTEM: "system",
  KYC: "kyc",
} as const;

export const SIDEBAR_ITEMS = [
  { label: "Dashboard", path: "/dashboard", icon: "LayoutDashboard" },
  { label: "Users", path: "/users", icon: "Users" },
  { label: "Transactions", path: "/transactions", icon: "ArrowLeftRight" },
  { label: "Financial", path: "/financial", icon: "Landmark" },
  { label: "KYC", path: "/kyc", icon: "ShieldCheck" },
  { label: "Reports", path: "/reports", icon: "BarChart3" },
  { label: "Monitoring", path: "/monitoring", icon: "Activity" },
  { label: "Roles", path: "/roles", icon: "Shield" },
  { label: "Notifications", path: "/notifications", icon: "Bell" },
  { label: "Audit Logs", path: "/audit", icon: "ScrollText" },
] as const;
