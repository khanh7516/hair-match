import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiSuccessResponse } from '../interfaces/api-response.interface';

/**
 * Global response interceptor that automatically wraps controller responses
 * in a standardized format and adds metadata to all successful responses.
 */
@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ApiSuccessResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiSuccessResponse<T>> {
    return next.handle().pipe(
      map((data) => {
        // Check if response is already formatted with our standard structure
        if (
          data &&
          typeof data === 'object' &&
          'success' in data &&
          typeof data.success === 'boolean'
        ) {
          // Response is already formatted, return as-is to preserve existing structure
          return data as ApiSuccessResponse<T>;
        }

        // Get request object for metadata
        const request = context.switchToHttp().getRequest();
        
        // Create standardized success response with metadata
        return {
          success: true,
          message: 'Request completed successfully',
          data,
          metadata: {
            timestamp: new Date().toISOString(),
            requestId: request.id || request.headers['x-request-id'],
          },
        } as ApiSuccessResponse<T>;
      }),
    );
  }
}