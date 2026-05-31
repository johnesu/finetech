import { AdminRole, Permission } from './common.types';

export interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: AdminRole;
  permissions: Permission[];
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminSession {
  id: string;
  adminId: string;
  ipAddress: string;
  userAgent: string;
  isActive: boolean;
  lastActivityAt: string;
  createdAt: string;
  expiresAt: string;
}

export interface AdminRole {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  isSystem: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAdminDto {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  role: AdminRole;
  permissions?: Permission[];
}

export interface UpdateAdminDto {
  firstName?: string;
  lastName?: string;
  role?: AdminRole;
  permissions?: Permission[];
  isActive?: boolean;
}

export interface PermissionGroup {
  module: string;
  permissions: Array<{
    key: Permission;
    label: string;
    description: string;
  }>;
}

export interface AuditLog {
  id: string;
  adminId: string;
  adminEmail: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  ipAddress: string;
  userAgent?: string;
  createdAt: string;
}

export interface AuditFilter {
  adminId?: string;
  action?: string;
  resource?: string;
  resourceId?: string;
  startDate?: string;
  endDate?: string;
}

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  newUsersToday: number;
  totalTransactions: number;
  transactionVolume: number;
  pendingTransactions: number;
  failedTransactions: number;
  totalWallets: number;
  totalCards: number;
  activeCards: number;
  pendingKyc: number;
  totalRevenue: number;
  revenueToday: number;
  growthRate: number;
}

export interface SystemMetrics {
  cpu: number;
  memory: number;
  disk: number;
  requestRate: number;
  errorRate: number;
  averageLatency: number;
  activeConnections: number;
  serviceStatus: Record<string, 'healthy' | 'degraded' | 'down'>;
}
