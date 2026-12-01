import { z } from 'zod';

const scoreSchema = z.number().min(0).max(100);

export const architectureEvaluationSchema = z.object({
  overallScore: scoreSchema,
  summary: z.string().min(1),
  strengths: z.array(z.string()),
  criticalIssues: z.array(z.string()),
  improvements: z.array(z.string()),
  assumptionsToValidate: z.array(z.string()),
  unnecessaryComplexity: z.array(z.string()),
  categories: z.object({
    requirementsCoverage: scoreSchema,
    scalability: scoreSchema,
    dataModeling: scoreSchema,
    reliability: scoreSchema,
    security: scoreSchema,
    observability: scoreSchema,
    tradeOffs: scoreSchema,
  }),
  interviewerQuestions: z.array(z.string()),
  suggestedNextSteps: z.array(z.string()),
});

export type ArchitectureEvaluation = z.infer<
  typeof architectureEvaluationSchema
>;

export const generatedChallengeSchema = z.object({
  name: z.string().min(1),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced', 'expert']),
  problemStatement: z.string().min(1),
  businessContext: z.string().min(1),
  functionalRequirements: z.array(z.string()).min(1),
  nonFunctionalRequirements: z.array(z.string()).min(1),
  capacityAssumptions: z.array(z.string()),
  interviewerQuestions: z.array(z.string()),
  progressiveConstraints: z.array(z.string()),
  expectedConsiderations: z.array(z.string()),
  commonMistakes: z.array(z.string()),
  tradeOffs: z.array(z.string()),
  tags: z.array(z.string()).optional(),
});

export type GeneratedChallenge = z.infer<typeof generatedChallengeSchema>;

export const hintResponseSchema = z.object({
  hint: z.string().min(1),
  level: z.number().int().min(1).max(5),
});

export type HintResponse = z.infer<typeof hintResponseSchema>;

export const stressTestResponseSchema = z.object({
  scenarios: z.array(z.string().min(1)).min(1),
});

export type StressTestResponse = z.infer<typeof stressTestResponseSchema>;

export const interviewerResponseSchema = z.object({
  questions: z.array(z.string().min(1)).min(1),
});

export type InterviewerResponse = z.infer<typeof interviewerResponseSchema>;
