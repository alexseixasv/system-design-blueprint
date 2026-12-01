import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';
import {
  sanitizeErrorMessage,
  scrubSecrets,
} from '../utils/sanitize-error-message';

@Catch()
export class SanitizedExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(SanitizedExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        response.status(status).json({
          statusCode: status,
          message: scrubSecrets(exceptionResponse),
        });
        return;
      }

      response.status(status).json(this.scrubObject(exceptionResponse));
      return;
    }

    this.logger.error(
      scrubSecrets(
        exception instanceof Error ? exception.message : 'Unhandled error',
      ),
      exception instanceof Error ? exception.stack : undefined,
    );

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: sanitizeErrorMessage(exception),
    });
  }

  private scrubObject(value: unknown): unknown {
    if (typeof value === 'string') {
      return scrubSecrets(value);
    }
    if (Array.isArray(value)) {
      return value.map((item) => this.scrubObject(item));
    }
    if (value && typeof value === 'object') {
      const result: Record<string, unknown> = {};
      for (const [key, entry] of Object.entries(value)) {
        result[key] = this.scrubObject(entry);
      }
      return result;
    }
    return value;
  }
}
