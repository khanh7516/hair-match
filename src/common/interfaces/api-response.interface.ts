/**
 * Pagination metadata for paginated responses
 */
export interface PaginationMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Generic success response interface
 */
export interface ApiSuccessResponse<T = any> {
  success: true;
  message: string;
  data: T;
  metadata?: {
    timestamp: string;
    requestId?: string;
    pagination?: PaginationMetadata;
  };
}

/**
 * Generic error response interface
 */
export interface ApiErrorResponse {
  success: false;
  error: string;
  details?: string[];
  statusCode: number;
  metadata?: {
    timestamp: string;
    requestId?: string;
    path?: string;
  };
}

/**
 * Union type for complete API response coverage
 */
export type ApiResponse<T = any> = ApiSuccessResponse<T> | ApiErrorResponse;