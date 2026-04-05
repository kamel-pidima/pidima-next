/** Shared API response types used across all modules. */

export interface PaginatedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface PaginationParams {
  page: number;
  size: number;
  sort?: string;
  direction?: 'ASC' | 'DESC';
}

export interface ApiErrorResponse {
  error: string;
  message: string;
  status: number;
  timestamp: string;
  details: string[];
}

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly details: string[],
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
