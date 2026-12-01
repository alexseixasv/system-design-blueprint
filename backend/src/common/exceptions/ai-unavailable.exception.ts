import { HttpException, HttpStatus } from '@nestjs/common';

export type AiUnavailableBody = {
  message: string;
  aiEnabled: false;
};

export class AiUnavailableException extends HttpException {
  constructor(
    message = 'AI Mentor is unavailable. Deterministic fallbacks should be used.',
  ) {
    const body: AiUnavailableBody = {
      message,
      aiEnabled: false,
    };
    super(body, HttpStatus.SERVICE_UNAVAILABLE);
  }
}
