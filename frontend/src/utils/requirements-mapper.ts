import type { RequirementsProfile } from '@/types/architecture'
import type { RequirementsProfile as DecisionProfile } from '@/utils/decision-engine'

/** Map wizard/store requirements into the decision-engine profile shape. */
export function toDecisionProfile(
  requirements: RequirementsProfile,
  domain?: string,
): DecisionProfile {
  const rpsEstimate =
    (requirements.dailyActiveUsers * requirements.requestsPerUser) / 86_400

  return {
    dau: requirements.dailyActiveUsers,
    rpsEstimate,
    needsRealtime: requirements.realtime,
    needsSearch: requirements.search,
    needsObjectStorage: requirements.fileStorage,
    needsAsync: requirements.asyncProcessing,
    consistency: requirements.consistency,
    geo: requirements.geographicDistribution === 'multi-region' ? 'multi' : 'single',
    latencyMs: requirements.latencyMs,
    peakMultiplier: requirements.peakMultiplier,
    domain: domain ?? requirements.problemStatement.slice(0, 80),
  }
}
