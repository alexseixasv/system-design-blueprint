import { describe, expect, it } from 'vitest'
import {
  recommendArchitecture,
  type RequirementsProfile,
} from './decision-engine'

const baseProfile: RequirementsProfile = {
  dau: 5_000,
  needsRealtime: false,
  needsSearch: false,
  needsObjectStorage: false,
  needsAsync: false,
  consistency: 'eventual',
  geo: 'single',
}

describe('recommendArchitecture', () => {
  it('recommends load-balancer for high traffic', () => {
    const result = recommendArchitecture({
      ...baseProfile,
      dau: 200_000,
      rpsEstimate: 2_000,
    })

    expect(result.recommended).toContain('load-balancer')
    expect(
      result.explanations.some((e) => e.componentId === 'load-balancer'),
    ).toBe(true)
  })

  it('recommends websockets and sse for realtime requirements', () => {
    const result = recommendArchitecture({
      ...baseProfile,
      needsRealtime: true,
    })

    expect(result.recommended).toContain('websockets')
    expect(result.recommended).toContain('sse')
  })

  it('recommends search-engine when search is required', () => {
    const result = recommendArchitecture({
      ...baseProfile,
      needsSearch: true,
    })

    expect(result.recommended).toContain('search-engine')
  })

  it('recommends sql-database for strong consistency', () => {
    const result = recommendArchitecture({
      ...baseProfile,
      consistency: 'strong',
    })

    expect(result.recommended).toContain('sql-database')
    expect(
      result.explanations.some(
        (e) =>
          e.componentId === 'sql-database' &&
          /strong|ACID|transaction/i.test(e.reason),
      ),
    ).toBe(true)
  })

  it('recommends object-storage (and usually CDN) for files', () => {
    const result = recommendArchitecture({
      ...baseProfile,
      needsObjectStorage: true,
    })

    expect(result.recommended).toContain('object-storage')
    expect(result.recommended).toContain('cdn')
  })

  it('recommends message-queue for async workloads', () => {
    const result = recommendArchitecture({
      ...baseProfile,
      needsAsync: true,
    })

    expect(result.recommended).toContain('message-queue')
    expect(result.recommended).toContain('background-workers')
  })

  it('marks multi-region unnecessary for single-region geo', () => {
    const result = recommendArchitecture({
      ...baseProfile,
      geo: 'single',
    })

    expect(result.unnecessary).toContain('multi-region')
  })

  it('recommends multi-region for geo=multi', () => {
    const result = recommendArchitecture({
      ...baseProfile,
      geo: 'multi',
    })

    expect(result.recommended).toContain('multi-region')
  })

  it('explains every recommended component', () => {
    const result = recommendArchitecture({
      ...baseProfile,
      dau: 100_000,
      needsRealtime: true,
      needsSearch: true,
      needsObjectStorage: true,
      needsAsync: true,
      consistency: 'strong',
      geo: 'multi',
    })

    for (const id of result.recommended) {
      expect(
        result.explanations.some((e) => e.componentId === id),
        `missing explanation for ${id}`,
      ).toBe(true)
    }
  })

  it('returns assumptions, trade-offs, bottlenecks, and validation steps', () => {
    const result = recommendArchitecture(baseProfile)

    expect(result.assumptions.length).toBeGreaterThan(0)
    expect(result.validationSteps.length).toBeGreaterThan(0)
    expect(Array.isArray(result.tradeOffs)).toBe(true)
    expect(Array.isArray(result.bottlenecks)).toBe(true)
  })
})
