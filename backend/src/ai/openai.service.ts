import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import OpenAI from 'openai';
import { AiConfigService } from '../config/ai-config.service';
import { sanitizeErrorMessage } from '../common/utils/sanitize-error-message';

export type ChatJsonRequest = {
  systemPrompt: string;
  userContent: string;
};

@Injectable()
export class OpenAiService {
  private readonly logger = new Logger(OpenAiService.name);
  private client: OpenAI | null = null;

  constructor(private readonly aiConfig: AiConfigService) {}

  private getClient(): OpenAI {
    if (!this.aiConfig.isReady) {
      throw new ServiceUnavailableException({
        message:
          'AI Mentor is unavailable. Deterministic fallbacks should be used.',
        aiEnabled: false,
      });
    }

    if (!this.client) {
      this.client = new OpenAI({
        apiKey: this.aiConfig.apiKey,
        timeout: this.aiConfig.requestTimeoutMs,
        maxRetries: 1,
      });
    }

    return this.client;
  }

  /** Test helper / DI override point. */
  setClient(client: OpenAI | null): void {
    this.client = client;
  }

  async createJsonCompletion(request: ChatJsonRequest): Promise<string> {
    const client = this.getClient();

    try {
      const completion = await client.chat.completions.create({
        model: this.aiConfig.model,
        temperature: 0.4,
        max_completion_tokens: this.aiConfig.maxOutputTokens,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: request.systemPrompt },
          { role: 'user', content: request.userContent },
        ],
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) {
        throw new ServiceUnavailableException(
          'AI returned an empty response. Please try again.',
        );
      }

      return content;
    } catch (error) {
      if (error instanceof ServiceUnavailableException) {
        throw error;
      }

      this.logger.warn(sanitizeErrorMessage(error));
      throw new ServiceUnavailableException(sanitizeErrorMessage(error));
    }
  }
}
