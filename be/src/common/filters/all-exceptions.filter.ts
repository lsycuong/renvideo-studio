// src/common/filters/all-exceptions.filter.ts
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { QueryFailedError } from 'typeorm';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const isProd = process.env.NODE_ENV === 'production';

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errorCode: string | undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();
      message =
        typeof res === 'string'
          ? res
          : (res as any).message || exception.message;
      errorCode = (res as any).error;
    } else if (exception instanceof QueryFailedError) {
      // DB constraint violations — driverError chứa detail
      status = HttpStatus.CONFLICT;
      message = 'Database constraint violation';
      if (!isProd) {
        message = (exception as any).detail || exception.message;
      }
      this.logger.error(`[DB Error] ${exception.message}`, exception.stack);
    } else if (exception instanceof Error) {
      this.logger.error(
        `[Unhandled Error] ${exception.message}`,
        exception.stack,
      );
    }

    // Log tất cả errors trên server
    if (status >= 500) {
      this.logger.error(
        `[${status}] ${request.method} ${request.url} — ${message}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
    } else {
      this.logger.warn(
        `[${status}] ${request.method} ${request.url} — ${message}`,
      );
    }

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message: message,
      ...(errorCode ? { error: errorCode } : {}),
      // Chỉ trả về stack trace khi không phải production
      ...(isProd ? {} : { stack: exception instanceof Error ? exception.stack : undefined }),
    });
  }
}
