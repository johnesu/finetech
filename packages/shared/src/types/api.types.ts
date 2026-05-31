import { SortOrder } from './common.types';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
  path?: string;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
    stack?: string;
  };
  timestamp: string;
  path?: string;
}

export interface PaginatedResponse<T> {
  success: true;
  data: T[];
  meta: PaginationMeta;
  timestamp: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: SortOrder;
}

export interface DateRangeParams {
  startDate?: string;
  endDate?: string;
}

export interface SearchParams {
  search?: string;
}

export type QueryParams = PaginationParams & DateRangeParams & SearchParams;

export interface ApiHealthResponse {
  status: 'healthy' | 'degraded' | 'unhealthy';
  uptime: number;
  timestamp: string;
  services: Record<string, { status: string; latency: number }>;
}

export interface ExportResponse {
  success: true;
  data: {
    url: string;
    format: 'csv' | 'pdf' | 'xlsx';
    expiresAt: string;
  };
}

export interface BulkOperationResponse {
  success: true;
  data: {
    total: number;
    succeeded: number;
    failed: number;
    errors: Array<{ id: string; error: string }>;
  };
}
