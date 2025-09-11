import { Module } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { ResponseInterceptor } from './interceptors/response.interceptor';
import { GlobalExceptionFilter } from './filters/global-exception.filter';

/**
 * Common module that provides shared functionality across the application.
 * This module exports common interfaces, utilities, interceptors, and filters
 * and registers global components for consistent response formatting.
 */
@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
  ],
  exports: [
    // Export providers so they can be used in other modules if needed
    ResponseInterceptor,
    GlobalExceptionFilter,
  ],
})
export class CommonModule {}