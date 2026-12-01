import {
  BadRequestException,
  Injectable,
  UnprocessableEntityException,
} from '@nestjs/common';
import type { ZodType } from 'zod';
import {
  architectureEvaluationSchema,
  generatedChallengeSchema,
  hintResponseSchema,
  interviewerResponseSchema,
  stressTestResponseSchema,
  type ArchitectureEvaluation,
  type GeneratedChallenge,
  type HintResponse,
  type InterviewerResponse,
  type StressTestResponse,
} from './schemas/architecture-evaluation.schema';

@Injectable()
export class EvaluationService {
  parseJsonPayload(raw: string): unknown {
    try {
      return JSON.parse(raw) as unknown;
    } catch {
      throw new UnprocessableEntityException(
        'AI returned an invalid response. Please try again.',
      );
    }
  }

  validateArchitectureEvaluation(payload: unknown): ArchitectureEvaluation {
    return this.parseWithSchema(architectureEvaluationSchema, payload);
  }

  validateGeneratedChallenge(payload: unknown): GeneratedChallenge {
    return this.parseWithSchema(generatedChallengeSchema, payload);
  }

  validateHint(payload: unknown): HintResponse {
    return this.parseWithSchema(hintResponseSchema, payload);
  }

  validateStressTest(payload: unknown): StressTestResponse {
    return this.parseWithSchema(stressTestResponseSchema, payload);
  }

  validateInterviewer(payload: unknown): InterviewerResponse {
    return this.parseWithSchema(interviewerResponseSchema, payload);
  }

  private parseWithSchema<T>(schema: ZodType<T>, payload: unknown): T {
    const result = schema.safeParse(payload);
    if (!result.success) {
      throw new UnprocessableEntityException(
        'AI returned an invalid response. Please try again.',
      );
    }
    return result.data;
  }

  assertNonEmptyText(value: string, field: string): void {
    if (!value.trim()) {
      throw new BadRequestException(`${field} must not be empty`);
    }
  }
}
