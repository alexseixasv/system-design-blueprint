import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { AppConfiguration } from './configuration';

export type AiStatusPayload = {
  enabled: boolean;
  configured: boolean;
  model: string | null;
  message: string;
};

@Injectable()
export class AiConfigService {
  constructor(private readonly configService: ConfigService) {}

  get frontendUrl(): string {
    return this.configService.getOrThrow<AppConfiguration['frontendUrl']>(
      'frontendUrl',
    );
  }

  get port(): number {
    return this.configService.getOrThrow<AppConfiguration['port']>('port');
  }

  get apiKey(): string {
    return this.configService.getOrThrow<AppConfiguration['openai']['apiKey']>(
      'openai.apiKey',
    );
  }

  get model(): string {
    return this.configService.getOrThrow<AppConfiguration['openai']['model']>(
      'openai.model',
    );
  }

  get flagEnabled(): boolean {
    return this.configService.getOrThrow<AppConfiguration['ai']['enabled']>(
      'ai.enabled',
    );
  }

  get maxOutputTokens(): number {
    return this.configService.getOrThrow<
      AppConfiguration['ai']['maxOutputTokens']
    >('ai.maxOutputTokens');
  }

  get requestTimeoutMs(): number {
    return this.configService.getOrThrow<
      AppConfiguration['ai']['requestTimeoutMs']
    >('ai.requestTimeoutMs');
  }

  get isConfigured(): boolean {
    return this.apiKey.length > 0;
  }

  /** Ready for live OpenAI calls (flag on + key present). */
  get isReady(): boolean {
    return this.flagEnabled && this.isConfigured;
  }

  getStatus(): AiStatusPayload {
    if (!this.flagEnabled) {
      return {
        enabled: false,
        configured: this.isConfigured,
        model: null,
        message:
          'AI Mentor is disabled. Deterministic tools remain available.',
      };
    }

    if (!this.isConfigured) {
      return {
        enabled: false,
        configured: false,
        model: null,
        message:
          'AI Mentor is enabled but OPENAI_API_KEY is missing. Configure the key on the server.',
      };
    }

    return {
      enabled: true,
      configured: true,
      model: this.model,
      message: `AI Mentor ready (${this.model}).`,
    };
  }
}
