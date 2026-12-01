import { UnprocessableEntityException } from '@nestjs/common';
import { EvaluationService } from './evaluation.service';

describe('EvaluationService', () => {
  const service = new EvaluationService();

  it('validates a complete architecture evaluation', () => {
    const payload = {
      overallScore: 80,
      summary: 'Good',
      strengths: ['a'],
      criticalIssues: [],
      improvements: ['b'],
      assumptionsToValidate: [],
      unnecessaryComplexity: [],
      categories: {
        requirementsCoverage: 80,
        scalability: 80,
        dataModeling: 80,
        reliability: 80,
        security: 80,
        observability: 80,
        tradeOffs: 80,
      },
      interviewerQuestions: ['Why this DB?'],
      suggestedNextSteps: ['Measure latency'],
    };

    expect(service.validateArchitectureEvaluation(payload).overallScore).toBe(
      80,
    );
  });

  it('rejects out-of-range scores', () => {
    expect(() =>
      service.validateArchitectureEvaluation({
        overallScore: -1,
        summary: 'x',
        strengths: [],
        criticalIssues: [],
        improvements: [],
        assumptionsToValidate: [],
        unnecessaryComplexity: [],
        categories: {
          requirementsCoverage: 10,
          scalability: 10,
          dataModeling: 10,
          reliability: 10,
          security: 10,
          observability: 10,
          tradeOffs: 10,
        },
        interviewerQuestions: [],
        suggestedNextSteps: [],
      }),
    ).toThrow(UnprocessableEntityException);
  });
});
