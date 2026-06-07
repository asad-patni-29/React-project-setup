/**
 * Global Type Definitions
 */

// API Response Types
export interface ApiResponse<T = unknown> {
  data: T;
  message?: string;
  status?: number;
}

export interface ApiError {
  message: string;
  status?: number;
  errors?: Record<string, string[]>;
}

// Pagination Types
export interface PaginationParams {
  page?: number;
  limit?: number;
  skip?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  skip: number;
  limit: number;
}

// API Request Config
export interface ApiRequestConfig {
  URL: string;
  params?: Record<string, unknown>;
  data?: unknown;
  headers?: Record<string, string>;
}

// Loading State Types
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
  success: boolean;
}

// Auth Types
export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  token: string;
}

export interface AuthState extends LoadingState {
  user: AuthUser | null;
  isAuthenticated: boolean;
}
