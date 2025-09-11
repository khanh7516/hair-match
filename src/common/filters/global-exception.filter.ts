import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiErrorResponse } from '../interfaces/api-response.interface';

/**
 * Global exception filter that standardizes all error responses
 * Handles HTTP exceptions, validation errors, and system errors
 */
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status: number;
    let errorResponse: ApiErrorResponse;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      errorResponse = this.handleHttpException(exception, request);
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      errorResponse = this.handleSystemError(exception, request);
    }

    // Log the error for monitoring
    this.logError(exception, request, status);

    response.status(status).json(errorResponse);
  }

  /**
   * Handle HTTP exceptions (400, 401, 403, 404, etc.)
   */
  private handleHttpException(exception: HttpException, request: Request): ApiErrorResponse {
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    // Handle validation errors from class-validator
    if (status === HttpStatus.BAD_REQUEST && this.isValidationError(exceptionResponse)) {
      return this.formatValidationError(exceptionResponse, status, request);
    }

    // Handle custom structured error responses
    if (this.isStructuredErrorResponse(exceptionResponse)) {
      return this.formatStructuredError(exceptionResponse, status, request);
    }

    // Handle standard HTTP exceptions
    return this.formatStandardError(exception, status, request);
  }

  /**
   * Handle system errors (500, database errors, etc.)
   */
  private handleSystemError(exception: unknown, request: Request): ApiErrorResponse {
    const status = HttpStatus.INTERNAL_SERVER_ERROR;
    
    // Sanitize error message for security
    const sanitizedMessage = this.sanitizeErrorMessage(exception);

    return {
      success: false,
      error: sanitizedMessage,
      statusCode: status,
      metadata: {
        timestamp: new Date().toISOString(),
        requestId: this.extractRequestId(request),
        path: request.url,
      },
    };
  }

  /**
   * Format validation errors from class-validator
   */
  private formatValidationError(
    exceptionResponse: any,
    status: number,
    request: Request,
  ): ApiErrorResponse {
    const validationErrors = exceptionResponse as any;
    let details: string[] = [];

    // Extract validation error messages
    if (Array.isArray(validationErrors.message)) {
      details = validationErrors.message;
    } else if (typeof validationErrors.message === 'string') {
      details = [validationErrors.message];
    }

    return {
      success: false,
      error: 'Validation failed',
      details,
      statusCode: status,
      metadata: {
        timestamp: new Date().toISOString(),
        requestId: this.extractRequestId(request),
        path: request.url,
      },
    };
  }

  /**
   * Format custom structured error responses
   */
  private formatStructuredError(
    exceptionResponse: any,
    status: number,
    request: Request,
  ): ApiErrorResponse {
    const structuredError = exceptionResponse as any;

    return {
      success: false,
      error: structuredError.error || structuredError.message || 'An error occurred',
      details: structuredError.details || undefined,
      statusCode: status,
      metadata: {
        timestamp: new Date().toISOString(),
        requestId: this.extractRequestId(request),
        path: request.url,
      },
    };
  }

  /**
   * Format standard HTTP exceptions
   */
  private formatStandardError(
    exception: HttpException,
    status: number,
    request: Request,
  ): ApiErrorResponse {
    const message = exception.message || this.getDefaultErrorMessage(status);

    return {
      success: false,
      error: message,
      statusCode: status,
      metadata: {
        timestamp: new Date().toISOString(),
        requestId: this.extractRequestId(request),
        path: request.url,
      },
    };
  }

  /**
   * Check if the exception response is a validation error
   */
  private isValidationError(exceptionResponse: any): boolean {
    return (
      typeof exceptionResponse === 'object' &&
      exceptionResponse !== null &&
      'message' in exceptionResponse &&
      (Array.isArray(exceptionResponse.message) ||
        typeof exceptionResponse.message === 'string')
    );
  }

  /**
   * Check if the exception response is already structured
   */
  private isStructuredErrorResponse(exceptionResponse: any): boolean {
    return (
      typeof exceptionResponse === 'object' &&
      exceptionResponse !== null &&
      ('error' in exceptionResponse || 'success' in exceptionResponse)
    );
  }

  /**
   * Extract request ID from request object or headers
   */
  private extractRequestId(request: Request): string | undefined {
    return (request as any).id || request.headers['x-request-id'] as string;
  }

  /**
   * Sanitize error messages to prevent sensitive information leakage
   */
  private sanitizeErrorMessage(exception: unknown): string {
    if (exception instanceof Error) {
      // Remove sensitive information from error messages
      const message = exception.message;
      
      // Check for common sensitive patterns and sanitize
      if (message.includes('password') || message.includes('token') || message.includes('secret')) {
        return 'Internal server error';
      }
      
      // For database errors, provide generic message
      if (message.includes('database') || message.includes('connection')) {
        return 'Database connection error';
      }
      
      return message;
    }
    
    return 'Internal server error';
  }

  /**
   * Get default error message for HTTP status codes
   */
  private getDefaultErrorMessage(status: number): string {
    switch (status) {
      case HttpStatus.BAD_REQUEST:
        return 'Bad Request';
      case HttpStatus.UNAUTHORIZED:
        return 'Unauthorized';
      case HttpStatus.FORBIDDEN:
        return 'Forbidden';
      case HttpStatus.NOT_FOUND:
        return 'Not Found';
      case HttpStatus.METHOD_NOT_ALLOWED:
        return 'Method Not Allowed';
      case HttpStatus.CONFLICT:
        return 'Conflict';
      case HttpStatus.UNPROCESSABLE_ENTITY:
        return 'Unprocessable Entity';
      case HttpStatus.INTERNAL_SERVER_ERROR:
        return 'Internal Server Error';
      default:
        return 'An error occurred';
    }
  }

  /**
   * Log error for monitoring and debugging
   */
  private logError(exception: unknown, request: Request, status: number): void {
    const requestId = this.extractRequestId(request);
    const errorMessage = exception instanceof Error ? exception.message : 'Unknown error';
    
    this.logger.error(
      `HTTP ${status} Error: ${errorMessage}`,
      {
        requestId,
        path: request.url,
        method: request.method,
        userAgent: request.headers['user-agent'],
        stack: exception instanceof Error ? exception.stack : undefined,
      },
    );
  }
}