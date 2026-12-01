export interface AiStatusResponse {
  enabled: boolean
  configured: boolean
  model: string | null
  message: string
}

export interface ArchitectureEvaluation {
  overallScore: number
  summary: string
  strengths: string[]
  criticalIssues: string[]
  improvements: string[]
  assumptionsToValidate: string[]
  unnecessaryComplexity: string[]
  categories: {
    requirementsCoverage: number
    scalability: number
    dataModeling: number
    reliability: number
    security: number
    observability: number
    tradeOffs: number
  }
  interviewerQuestions: string[]
  suggestedNextSteps: string[]
}

function apiBase() {
  return import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${apiBase()}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `Request failed: ${res.status}`)
  }
  return res.json() as Promise<T>
}

export async function getAiStatus(): Promise<AiStatusResponse> {
  const res = await fetch(`${apiBase()}/api/ai/status`)
  if (!res.ok) throw new Error('AI status unavailable')
  return res.json() as Promise<AiStatusResponse>
}

export async function getHealth() {
  const res = await fetch(`${apiBase()}/api/health`)
  if (!res.ok) throw new Error('Health check failed')
  return res.json()
}

export function generateChallenge(payload: unknown) {
  return postJson('/api/ai/generate-challenge', payload)
}

export function evaluateArchitecture(payload: unknown) {
  return postJson<ArchitectureEvaluation>('/api/ai/evaluate-architecture', payload)
}

export function requestHint(payload: unknown) {
  return postJson<{ hint: string; level: number }>('/api/ai/hint', payload)
}

export function stressTestArchitecture(payload: unknown) {
  return postJson<{ scenarios: string[] }>('/api/ai/stress-test', payload)
}

export function simulateInterviewer(payload: unknown) {
  return postJson<{ questions: string[] }>('/api/ai/simulate-interviewer', payload)
}
