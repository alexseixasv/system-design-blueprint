import { describe, expect, it } from 'vitest'
import {
  CapacityValidationError,
  DAYS_PER_MONTH,
  DAYS_PER_YEAR,
  estimateCapacity,
  SECONDS_PER_DAY,
  validateCapacityInputs,
  type CapacityInputs,
} from './capacity'

const baseInputs: CapacityInputs = {
  dailyActiveUsers: 100_000,
  requestsPerUserPerDay: 20,
  peakMultiplier: 3,
  readPercentage: 80,
  writePercentage: 20,
  avgRequestPayloadBytes: 512,
  avgResponsePayloadBytes: 2048,
  avgPersistedRecordBytes: 1024,
  retentionDays: 365,
  replicationFactor: 3,
  cacheHitRatio: 0.8,
  targetAvailability: 0.999,
  avgLatencyMs: 100,
  sustainedInstanceRps: 500,
  cacheableReadPercentage: 1,
}

describe('validateCapacityInputs', () => {
  it('accepts valid inputs', () => {
    expect(() => validateCapacityInputs(baseInputs)).not.toThrow()
  })

  it('rejects read + write that do not sum to ~100', () => {
    expect(() =>
      validateCapacityInputs({
        ...baseInputs,
        readPercentage: 70,
        writePercentage: 10,
      }),
    ).toThrow(CapacityValidationError)
  })

  it('rejects ratios outside 0–1', () => {
    expect(() =>
      validateCapacityInputs({ ...baseInputs, cacheHitRatio: 1.2 }),
    ).toThrow(/cacheHitRatio/)
    expect(() =>
      validateCapacityInputs({ ...baseInputs, targetAvailability: -0.1 }),
    ).toThrow(/targetAvailability/)
  })
})

describe('estimateCapacity formulas', () => {
  it('computes daily requests, average and peak RPS', () => {
    const result = estimateCapacity(baseInputs)

    expect(result.dailyRequests).toBe(2_000_000)
    expect(result.averageRps).toBeCloseTo(2_000_000 / SECONDS_PER_DAY)
    expect(result.peakRps).toBeCloseTo((2_000_000 / SECONDS_PER_DAY) * 3)
  })

  it('splits peak RPS by read/write ratios', () => {
    const result = estimateCapacity(baseInputs)

    expect(result.readRps).toBeCloseTo(result.peakRps * 0.8)
    expect(result.writeRps).toBeCloseTo(result.peakRps * 0.2)
    expect(result.readRps + result.writeRps).toBeCloseTo(result.peakRps)
  })

  it('estimates storage growth, retention, and replication', () => {
    const result = estimateCapacity(baseInputs)
    const dailyWrites = result.dailyRequests * 0.2
    const dailyStorage = dailyWrites * 1024

    expect(result.dailyStorageGrowthBytes).toBeCloseTo(dailyStorage)
    expect(result.monthlyStorageGrowthBytes).toBeCloseTo(
      dailyStorage * DAYS_PER_MONTH,
    )
    expect(result.annualStorageGrowthBytes).toBeCloseTo(
      dailyStorage * DAYS_PER_YEAR,
    )
    expect(result.retainedStorageBytes).toBeCloseTo(dailyStorage * 365)
    expect(result.replicatedStorageBytes).toBeCloseTo(
      result.retainedStorageBytes * 3,
    )
  })

  it('estimates inbound/outbound bandwidth at peak RPS', () => {
    const result = estimateCapacity(baseInputs)

    expect(result.inboundBandwidthBytesPerSec).toBeCloseTo(
      result.peakRps * 512,
    )
    expect(result.outboundBandwidthBytesPerSec).toBeCloseTo(
      result.peakRps * 2048,
    )
  })

  it('estimates DB read traffic after caching', () => {
    const result = estimateCapacity({
      ...baseInputs,
      cacheHitRatio: 0.75,
      cacheableReadPercentage: 1,
    })

    expect(result.estimatedDbReadRps).toBeCloseTo(result.readRps * (1 - 0.75))
  })

  it('does not treat every read as cacheable unless configured', () => {
    const result = estimateCapacity({
      ...baseInputs,
      cacheHitRatio: 1,
      cacheableReadPercentage: 0.5,
    })

    // Even with 100% hit ratio, half of reads still hit the DB.
    expect(result.estimatedDbReadRps).toBeCloseTo(result.readRps * 0.5)
  })

  it("applies Little's Law to concurrent in-flight requests, not users", () => {
    const result = estimateCapacity({
      ...baseInputs,
      avgLatencyMs: 200,
    })

    expect(result.concurrentInFlightRequests).toBeCloseTo(
      result.peakRps * 0.2,
    )
    // Must not equal DAU or confuse users with requests.
    expect(result.concurrentInFlightRequests).not.toBe(
      baseInputs.dailyActiveUsers,
    )
  })

  it('ceils application instances from peak RPS', () => {
    const result = estimateCapacity({
      ...baseInputs,
      sustainedInstanceRps: 10,
    })

    expect(result.estimatedAppInstances).toBe(Math.ceil(result.peakRps / 10))
  })

  it('returns null instances when sustained throughput is omitted', () => {
    const { sustainedInstanceRps: _, ...without } = baseInputs
    const result = estimateCapacity(without)
    expect(result.estimatedAppInstances).toBeNull()
  })

  it('computes allowed downtime from availability', () => {
    const result = estimateCapacity({
      ...baseInputs,
      targetAvailability: 0.999,
    })

    expect(result.allowedDowntimeSecondsPerDay).toBeCloseTo(
      SECONDS_PER_DAY * 0.001,
    )
    expect(result.allowedDowntimeSecondsPerMonth).toBeCloseTo(
      result.allowedDowntimeSecondsPerDay * DAYS_PER_MONTH,
    )
    expect(result.allowedDowntimeSecondsPerYear).toBeCloseTo(
      result.allowedDowntimeSecondsPerDay * DAYS_PER_YEAR,
    )
  })

  it('returns formula strings for UI display', () => {
    const result = estimateCapacity(baseInputs)
    expect(result.formulas.peakRps).toMatch(/Peak RPS/)
    expect(result.formulas.concurrentInFlightRequests).toMatch(/Little/)
    expect(result.assumptions.length).toBeGreaterThan(0)
  })
})
