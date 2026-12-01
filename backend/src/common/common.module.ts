import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { SanitizedExceptionFilter } from './filters/sanitized-exception.filter';

@Module({
  providers: [
    {
      provide: APP_FILTER,
      useClass: SanitizedExceptionFilter,
    },
  ],
})
export class CommonModule {}
