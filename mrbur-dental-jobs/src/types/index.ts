// Export all types from a single entry point
export * from './user.types';
export * from './job.types';
export * from './application.types';

// Common types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  page?: number;
  per_page?: number;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface FileUpload {
  file: File;
  preview?: string;
  progress?: number;
}

export interface ErrorResponse {
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}

export interface SuccessResponse {
  message: string;
  data?: unknown;
}