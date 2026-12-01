import { z } from 'zod'

export const architectureEvaluationSchema = z.object({
  overallScore: z.number().min(0).max(100),
  summary: z.string().min(1),
  strengths: z.array(z.string()),
  criticalIssues: z.array(z.string()),
  improvements: z.array(z.string()),
  assumptionsToValidate: z.array(z.string()),
  unnecessaryComplexity: z.array(z.string()),
  categories: z.object({
    requirementsCoverage: z.number().min(0).max(100),
    scalability: z.number().min(0).max(100),
    dataModeling: z.number().min(0).max(100),
    reliability: z.number().min(0).max(100),
    security: z.number().min(0).max(100),
    observability: z.number().min(0).max(100),
    tradeOffs: z.number().min(0).max(100),
  }),
  interviewerQuestions: z.array(z.string()),
  suggestedNextSteps: z.array(z.string()),
})

export type ArchitectureEvaluation = z.infer<typeof architectureEvaluationSchema>
