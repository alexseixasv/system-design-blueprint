import type { Edge, Node } from '@xyflow/react'
import type { ArchitectureNodeData } from '@/types/architecture'
import { recommendArchitecture } from '@/utils/decision-engine'
import type { RequirementsProfile as DecisionProfile } from '@/utils/decision-engine'

export interface DeterministicFinding {
  id: string
  severity: 'info' | 'warning' | 'critical'
  title: string
  detail: string
}

export interface DeterministicEvalResult {
  overallScore: number
  summary: string
  findings: DeterministicFinding[]
  strengths: string[]
  criticalIssues: string[]
  improvements: string[]
  interviewerQuestions: string[]
}

const DATASTORE_CATEGORIES = new Set(['databases', 'storage', 'caching'])
const OBSERVABILITY_IDS = new Set([
  'observability',
  'metrics',
  'logging',
  'distributed-tracing',
])
const ENTRY_IDS = new Set(['api-gateway', 'load-balancer', 'reverse-proxy', 'cdn'])

function nodeComponentIds(nodes: Node[]): string[] {
  return nodes
    .map((n) => {
      const data = n.data as Partial<ArchitectureNodeData> | undefined
      return data?.componentId ?? (typeof data?.label === 'string' ? data.label : n.id)
    })
    .filter(Boolean)
}

function nodeCategories(nodes: Node[]): string[] {
  return nodes
    .map((n) => (n.data as Partial<ArchitectureNodeData> | undefined)?.category)
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
}

/**
 * Offline architecture checks — never fabricates AI feedback.
 * Uses graph structure + optional decision-engine recommendations.
 */
export function evaluateArchitectureDeterministic(input: {
  nodes: Node[]
  edges: Edge[]
  decisionProfile?: DecisionProfile
  challengeHints?: string[]
}): DeterministicEvalResult {
  const { nodes, edges, decisionProfile, challengeHints = [] } = input
  const findings: DeterministicFinding[] = []
  const strengths: string[] = []
  const criticalIssues: string[] = []
  const improvements: string[] = []
  const ids = new Set(nodeComponentIds(nodes))
  const categories = nodeCategories(nodes)

  if (nodes.length === 0) {
    criticalIssues.push('Diagrama vazio — nenhum componente foi adicionado.')
    findings.push({
      id: 'empty-graph',
      severity: 'critical',
      title: 'Arquitetura vazia',
      detail: 'Adicione pelo menos um caminho cliente → API → datastore.',
    })
  }

  const hasDatastore = categories.some((c) => DATASTORE_CATEGORIES.has(c))
  if (nodes.length > 0 && !hasDatastore) {
    criticalIssues.push('Nenhum datastore/cache detectado.')
    findings.push({
      id: 'no-datastore',
      severity: 'critical',
      title: 'Sem camada de dados',
      detail:
        'A maioria dos sistemas precisa de SQL/NoSQL, object storage ou cache como fonte de verdade.',
    })
  } else if (hasDatastore) {
    strengths.push('Há pelo menos um componente de dados/cache.')
  }

  const hasObservability = [...ids].some((id) => OBSERVABILITY_IDS.has(id)) ||
    categories.includes('observability')
  if (nodes.length > 0 && !hasObservability) {
    improvements.push('Adicione observabilidade (métricas, logs, traces).')
    findings.push({
      id: 'missing-observability',
      severity: 'warning',
      title: 'Observabilidade ausente',
      detail:
        'Sem métricas/logs/traces fica difícil validar capacity assumptions e diagnosticar falhas.',
    })
  } else if (hasObservability) {
    strengths.push('Observabilidade presente no diagrama.')
  }

  const hasEntry = [...ids].some((id) => ENTRY_IDS.has(id))
  if (nodes.length >= 2 && !hasEntry) {
    improvements.push('Considere API Gateway, Load Balancer ou CDN na borda.')
    findings.push({
      id: 'missing-edge',
      severity: 'info',
      title: 'Entrada de tráfego pouco explícita',
      detail: 'Um ponto de entrada claro facilita discutir auth, rate limit e roteamento.',
    })
  }

  if (nodes.length >= 2 && edges.length === 0) {
    criticalIssues.push('Componentes sem conexões — mostre o fluxo de dados.')
    findings.push({
      id: 'no-edges',
      severity: 'critical',
      title: 'Sem arestas',
      detail: 'Conecte os nós com protocolos (HTTPS, REST, SQL, Publish…).',
    })
  } else if (edges.length > 0) {
    strengths.push(`${edges.length} conexão(ões) documentando o fluxo.`)
  }

  if (decisionProfile) {
    const rec = recommendArchitecture(decisionProfile)
    const missing = rec.recommended.filter((id) => !ids.has(id))
    for (const id of missing.slice(0, 6)) {
      const reason =
        rec.explanations.find((e) => e.componentId === id)?.reason ??
        'Recomendado pelas regras determinísticas atuais.'
      improvements.push(`Considere adicionar: ${id}`)
      findings.push({
        id: `missing-rec-${id}`,
        severity: 'warning',
        title: `Recomendado ausente: ${id}`,
        detail: reason,
      })
    }
    const presentUnnecessary = rec.unnecessary.filter((id) => ids.has(id))
    for (const id of presentUnnecessary.slice(0, 4)) {
      improvements.push(`Possível complexidade desnecessária: ${id}`)
      findings.push({
        id: `unnecessary-${id}`,
        severity: 'info',
        title: `Possivelmente desnecessário: ${id}`,
        detail:
          rec.explanations.find((e) => e.componentId === id)?.reason ??
          'As regras atuais sugerem que este componente pode ser adiado.',
      })
    }
  }

  for (const hint of challengeHints.slice(0, 5)) {
    findings.push({
      id: `hint-${hint.slice(0, 24)}`,
      severity: 'info',
      title: 'Dica do desafio',
      detail: hint,
    })
  }

  const penalty =
    criticalIssues.length * 18 +
    findings.filter((f) => f.severity === 'warning').length * 8 +
    findings.filter((f) => f.severity === 'info').length * 2
  const overallScore = Math.max(15, Math.min(95, 88 - penalty + strengths.length * 3))

  const summary =
    nodes.length === 0
      ? 'Nenhuma arquitetura para avaliar — comece pelo caminho feliz mais simples.'
      : criticalIssues.length > 0
        ? `Avaliação determinística encontrou ${criticalIssues.length} problema(s) crítico(s).`
        : `Avaliação determinística concluída com score ${overallScore}/100 (sem IA).`

  return {
    overallScore,
    summary,
    findings,
    strengths,
    criticalIssues,
    improvements,
    interviewerQuestions: [
      'Where is the single source of truth for writes?',
      'What fails first under 3× peak traffic?',
      'How do you observe success and error rates in production?',
      'Which consistency guarantees did you explicitly choose?',
    ],
  }
}
