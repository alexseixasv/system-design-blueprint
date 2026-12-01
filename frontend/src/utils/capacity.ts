export const SECONDS_PER_DAY = 86_400
export const DAYS_PER_MONTH = 30
export const DAYS_PER_YEAR = 365

export interface CapacityInputs {
  dailyActiveUsers: number
  requestsPerUserPerDay: number
  peakMultiplier: number
  readPercentage: number
  writePercentage: number
  avgRequestPayloadBytes: number
  avgResponsePayloadBytes: number
  avgPersistedRecordBytes: number
  retentionDays: number
  replicationFactor: number
  cacheHitRatio: number
  /** 0–1 share of reads eligible for caching. Default 1. */
  cacheableReadPercentage?: number
  targetAvailability: number
  avgLatencyMs: number
  sustainedInstanceRps?: number
}

export interface CapacityResults {
  dailyRequests: number
  averageRps: number
  peakRps: number
  readRps: number
  writeRps: number
  dailyStorageGrowthBytes: number
  monthlyStorageGrowthBytes: number
  annualStorageGrowthBytes: number
  retainedStorageBytes: number
  replicatedStorageBytes: number
  inboundBandwidthBytesPerSec: number
  outboundBandwidthBytesPerSec: number
  estimatedDbReadRps: number
  concurrentInFlightRequests: number
  estimatedAppInstances: number | null
  allowedDowntimeSecondsPerDay: number
  allowedDowntimeSecondsPerMonth: number
  allowedDowntimeSecondsPerYear: number
  formulas: Record<string, string>
  assumptions: string[]
}

export class CapacityValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'CapacityValidationError'
  }
}

export const defaultCapacityInputs: CapacityInputs = {
  dailyActiveUsers: 100_000,
  requestsPerUserPerDay: 20,
  peakMultiplier: 3,
  readPercentage: 80,
  writePercentage: 20,
  avgRequestPayloadBytes: 512,
  avgResponsePayloadBytes: 2_048,
  avgPersistedRecordBytes: 1_024,
  retentionDays: 365,
  replicationFactor: 3,
  cacheHitRatio: 0.8,
  cacheableReadPercentage: 1,
  targetAvailability: 0.999,
  avgLatencyMs: 100,
  sustainedInstanceRps: 200,
}

export function validateCapacityInputs(inputs: CapacityInputs): void {
  const ratioSum = inputs.readPercentage + inputs.writePercentage
  if (Math.abs(ratioSum - 100) > 0.01) {
    throw new CapacityValidationError(
      `readPercentage + writePercentage must sum to ~100 (got ${ratioSum})`,
    )
  }
  assertNonNegative('dailyActiveUsers', inputs.dailyActiveUsers)
  assertNonNegative('requestsPerUserPerDay', inputs.requestsPerUserPerDay)
  assertPositive('peakMultiplier', inputs.peakMultiplier)
  assertUnitInterval('cacheHitRatio', inputs.cacheHitRatio)
  assertUnitInterval('targetAvailability', inputs.targetAvailability)
  if (inputs.cacheableReadPercentage !== undefined) {
    assertUnitInterval('cacheableReadPercentage', inputs.cacheableReadPercentage)
  }
  if (inputs.sustainedInstanceRps !== undefined) {
    assertPositive('sustainedInstanceRps', inputs.sustainedInstanceRps)
  }
}

export function estimateCapacity(inputs: CapacityInputs): CapacityResults {
  validateCapacityInputs(inputs)

  const readRatio = inputs.readPercentage / 100
  const writeRatio = inputs.writePercentage / 100
  const cacheableReadPercentage = inputs.cacheableReadPercentage ?? 1

  const dailyRequests = inputs.dailyActiveUsers * inputs.requestsPerUserPerDay
  const averageRps = dailyRequests / SECONDS_PER_DAY
  const peakRps = averageRps * inputs.peakMultiplier
  const readRps = peakRps * readRatio
  const writeRps = peakRps * writeRatio

  const dailyWrites = dailyRequests * writeRatio
  const dailyStorageGrowthBytes = dailyWrites * inputs.avgPersistedRecordBytes
  const monthlyStorageGrowthBytes = dailyStorageGrowthBytes * DAYS_PER_MONTH
  const annualStorageGrowthBytes = dailyStorageGrowthBytes * DAYS_PER_YEAR
  const retainedStorageBytes = dailyStorageGrowthBytes * inputs.retentionDays
  const replicatedStorageBytes = retainedStorageBytes * inputs.replicationFactor

  const inboundBandwidthBytesPerSec = peakRps * inputs.avgRequestPayloadBytes
  const outboundBandwidthBytesPerSec = peakRps * inputs.avgResponsePayloadBytes

  const cacheableReadRps = readRps * cacheableReadPercentage
  const nonCacheableReadRps = readRps - cacheableReadRps
  const estimatedDbReadRps =
    cacheableReadRps * (1 - inputs.cacheHitRatio) + nonCacheableReadRps

  const concurrentInFlightRequests = peakRps * (inputs.avgLatencyMs / 1000)
  const estimatedAppInstances =
    inputs.sustainedInstanceRps && inputs.sustainedInstanceRps > 0
      ? Math.ceil(peakRps / inputs.sustainedInstanceRps)
      : null

  const allowedDowntimeSecondsPerDay = SECONDS_PER_DAY * (1 - inputs.targetAvailability)
  const allowedDowntimeSecondsPerMonth = allowedDowntimeSecondsPerDay * DAYS_PER_MONTH
  const allowedDowntimeSecondsPerYear = allowedDowntimeSecondsPerDay * DAYS_PER_YEAR

  return {
    dailyRequests,
    averageRps,
    peakRps,
    readRps,
    writeRps,
    dailyStorageGrowthBytes,
    monthlyStorageGrowthBytes,
    annualStorageGrowthBytes,
    retainedStorageBytes,
    replicatedStorageBytes,
    inboundBandwidthBytesPerSec,
    outboundBandwidthBytesPerSec,
    estimatedDbReadRps,
    concurrentInFlightRequests,
    estimatedAppInstances,
    allowedDowntimeSecondsPerDay,
    allowedDowntimeSecondsPerMonth,
    allowedDowntimeSecondsPerYear,
    formulas: {
      dailyRequests: 'Daily Requests = DAU × Requests Per User',
      averageRps: 'Average RPS = Daily Requests / 86,400',
      peakRps: 'Peak RPS = Average RPS × Peak Multiplier',
      readRps: 'Read RPS = Peak RPS × Read Ratio',
      writeRps: 'Write RPS = Peak RPS × Write Ratio',
      dailyStorageGrowthBytes: 'Daily Storage = Daily Writes × Persisted Record Size',
      retainedStorageBytes: 'Retained Storage = Daily Storage × Retention Days',
      replicatedStorageBytes: 'Replicated Storage = Retained Storage × Replication Factor',
      estimatedDbReadRps:
        'DB Read RPS = Cacheable Read RPS × (1 − Cache Hit Ratio) + Non-Cacheable Read RPS',
      concurrentInFlightRequests:
        "Concurrent Requests ≈ Peak RPS × Avg Latency (s) — Little's Law",
      allowedDowntimeSecondsPerDay: 'Allowed Downtime = Period × (1 − Availability)',
      estimatedAppInstances: 'App Instances ≈ ceil(Peak RPS / Sustainable Instance RPS)',
    },
    assumptions: [
      'Average RPS assumes uniform traffic; peak multiplier models busy periods.',
      'Concurrent requests are in-flight requests (Little’s Law), not concurrent users.',
      'Only cacheableReadPercentage of reads are eligible for cache hits.',
      'Each write is modeled as persisting one record of avgPersistedRecordBytes.',
      'sustainedInstanceRps is an explicit user assumption, not an invented infra limit.',
    ],
  }
}

/** Alias used by UI stores */
export const calculateCapacity = estimateCapacity

function assertNonNegative(name: string, value: number) {
  if (!Number.isFinite(value) || value < 0) {
    throw new CapacityValidationError(`${name} must be a non-negative finite number`)
  }
}

function assertPositive(name: string, value: number) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new CapacityValidationError(`${name} must be a positive finite number`)
  }
}

function assertUnitInterval(name: string, value: number) {
  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new CapacityValidationError(`${name} must be between 0 and 1`)
  }
}
