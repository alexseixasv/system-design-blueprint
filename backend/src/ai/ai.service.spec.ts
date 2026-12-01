import { ServiceUnavailableException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { AiService } from './ai.service'

describe('AiService', () => {
  const createService = (env: Record<string, string | undefined>) => {
    const config = {
      get: (key: string) => env[key],
    } as ConfigService
    return new AiService(config)
  }

  it('reports disabled status without key', () => {
    const service = createService({
      AI_ENABLED: 'false',
      OPENAI_API_KEY: undefined,
      OPENAI_MODEL: 'gpt-4o-mini',
    })
    const status = service.getStatus()
    expect(status.enabled).toBe(false)
    expect(status.configured).toBe(false)
  })

  it('throws when evaluating while disabled', async () => {
    const service = createService({ AI_ENABLED: 'false', OPENAI_API_KEY: '' })
    await expect(
      service.evaluateArchitecture({
        problemStatement: 'URL shortener',
        functionalRequirements: ['shorten'],
        nonFunctionalRequirements: ['low latency'],
        architectureNodes: [],
        architectureEdges: [],
      }),
    ).rejects.toBeInstanceOf(ServiceUnavailableException)
  })
})
