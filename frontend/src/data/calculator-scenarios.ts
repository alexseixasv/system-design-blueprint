import type { CapacityInputs } from '@/utils/capacity'

export interface CalculatorScenario {
  id: string
  name: string
  description: string
  inputs: CapacityInputs
}

/**
 * Named capacity-calculator scenarios for live teaching.
 */
export const calculatorScenarios: CalculatorScenario[] = [
  {
    id: 'startup',
    name: 'Startup',
    description:
      'Produto early-stage com DAU modesto, picos suaves e retenção curta — bom para mostrar monólito + SQL.',
    inputs: {
      dailyActiveUsers: 10_000,
      requestsPerUserPerDay: 15,
      peakMultiplier: 2,
      readPercentage: 85,
      writePercentage: 15,
      avgRequestPayloadBytes: 400,
      avgResponsePayloadBytes: 1_500,
      avgPersistedRecordBytes: 800,
      retentionDays: 90,
      replicationFactor: 2,
      cacheHitRatio: 0.6,
      targetAvailability: 0.99,
      avgLatencyMs: 120,
      sustainedInstanceRps: 200,
      cacheableReadPercentage: 0.9,
    },
  },
  {
    id: 'mid-scale',
    name: 'Mid-scale',
    description:
      'App consumer em crescimento (centenas de milhares de DAU) com HA padrão e cache maduro.',
    inputs: {
      dailyActiveUsers: 500_000,
      requestsPerUserPerDay: 25,
      peakMultiplier: 3,
      readPercentage: 80,
      writePercentage: 20,
      avgRequestPayloadBytes: 600,
      avgResponsePayloadBytes: 2_500,
      avgPersistedRecordBytes: 1_200,
      retentionDays: 365,
      replicationFactor: 3,
      cacheHitRatio: 0.8,
      targetAvailability: 0.999,
      avgLatencyMs: 80,
      sustainedInstanceRps: 400,
      cacheableReadPercentage: 0.85,
    },
  },
  {
    id: 'black-friday',
    name: 'Black Friday',
    description:
      'E-commerce em flash sale: peak multiplier extremo e rajadas de escrita no checkout.',
    inputs: {
      dailyActiveUsers: 2_000_000,
      requestsPerUserPerDay: 40,
      peakMultiplier: 12,
      readPercentage: 70,
      writePercentage: 30,
      avgRequestPayloadBytes: 800,
      avgResponsePayloadBytes: 3_000,
      avgPersistedRecordBytes: 1_500,
      retentionDays: 730,
      replicationFactor: 3,
      cacheHitRatio: 0.7,
      targetAvailability: 0.999,
      avgLatencyMs: 150,
      sustainedInstanceRps: 500,
      cacheableReadPercentage: 0.75,
    },
  },
  {
    id: 'global-streaming',
    name: 'Global Streaming',
    description:
      'Plataforma de mídia global: respostas pesadas, retenção longa e meta de disponibilidade multi-região.',
    inputs: {
      dailyActiveUsers: 20_000_000,
      requestsPerUserPerDay: 30,
      peakMultiplier: 4,
      readPercentage: 95,
      writePercentage: 5,
      avgRequestPayloadBytes: 300,
      avgResponsePayloadBytes: 50_000,
      avgPersistedRecordBytes: 2_048,
      retentionDays: 1_095,
      replicationFactor: 4,
      cacheHitRatio: 0.9,
      targetAvailability: 0.9999,
      avgLatencyMs: 60,
      sustainedInstanceRps: 800,
      cacheableReadPercentage: 0.95,
    },
  },
  {
    id: 'chat-realtime',
    name: 'Chat realtime',
    description:
      'Mensageria com muitas requests por usuário e latência baixa; útil para discutir conexões persistentes vs RPS puro.',
    inputs: {
      dailyActiveUsers: 5_000_000,
      requestsPerUserPerDay: 80,
      peakMultiplier: 5,
      readPercentage: 60,
      writePercentage: 40,
      avgRequestPayloadBytes: 256,
      avgResponsePayloadBytes: 512,
      avgPersistedRecordBytes: 400,
      retentionDays: 730,
      replicationFactor: 3,
      cacheHitRatio: 0.5,
      targetAvailability: 0.999,
      avgLatencyMs: 40,
      sustainedInstanceRps: 300,
      cacheableReadPercentage: 0.4,
    },
  },
]

export function getCalculatorScenario(
  id: string,
): CalculatorScenario | undefined {
  return calculatorScenarios.find((scenario) => scenario.id === id)
}
