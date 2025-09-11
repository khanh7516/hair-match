import { ApiSuccessResponse, ApiErrorResponse, PaginationMetadata } from '../interfaces/api-response.interface';

/**
 * Create a standardized success response
 * @param data - The response data
 * @param message - Optional success message
 * @returns Formatted success response
 */
export function createSuccessResponse<T>(
  data: T,
  message: string = 'Request completed successfully'
): ApiSuccessResponse<T> {
  return {
    success: true,
    message,
    data,
    metadata: {
      timestamp: new Date().toISOString(),
    },
  };
}

/**
 * Create a standardized error response
 * @param error - The error message
 * @param details - Optional array of detailed error messages
 * @param statusCode - HTTP status code (defaults to 400)
 * @returns Formatted error response
 */
export function createErrorResponse(
  error: string,
  details?: string[],
  statusCode: number = 400
): ApiErrorResponse {
  return {
    success: false,
    error,
    details,
    statusCode,
    metadata: {
      timestamp: new Date().toISOString(),
    },
  };
}

/**
 * Create a standardized paginated response
 * @param data - Array of data items
 * @param pagination - Pagination metadata
 * @param message - Optional success message
 * @returns Formatted paginated response
 */
export function createPaginatedResponse<T>(
  data: T[],
  pagination: PaginationMetadata,
  message: string = 'Data retrieved successfully'
): ApiSuccessResponse<T[]> {
  return {
    success: true,
    message,
    data,
    metadata: {
      timestamp: new Date().toISOString(),
      pagination,
    },
  };
}

/**
 * Create a success response with request ID
 * @param data - The response data
 * @param requestId - Request identifier for tracing
 * @param message - Optional success message
 * @returns Formatted success response with request ID
 */
export function createSuccessResponseWithRequestId<T>(
  data: T,
  requestId: string,
  message: string = 'Request completed successfully'
): ApiSuccessResponse<T> {
  return {
    success: true,
    message,
    data,
    metadata: {
      timestamp: new Date().toISOString(),
      requestId,
    },
  };
}

/**
 * Create an error response with request context
 * @param error - The error message
 * @param path - Request path for debugging
 * @param details - Optional array of detailed error messages
 * @param statusCode - HTTP status code (defaults to 400)
 * @param requestId - Optional request identifier
 * @returns Formatted error response with context
 */
export function createErrorResponseWithContext(
  error: string,
  path: string,
  details?: string[],
  statusCode: number = 400,
  requestId?: string
): ApiErrorResponse {
  return {
    success: false,
    error,
    details,
    statusCode,
    metadata: {
      timestamp: new Date().toISOString(),
      requestId,
      path,
    },
  };
}