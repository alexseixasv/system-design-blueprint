/**
 * Example interviewer questions for the requirements wizard.
 * English prompts with Portuguese teaching notes (not a conflicting RequirementsProfile).
 */

export type InterviewerQuestionPhase =
  | 'opening'
  | 'functional'
  | 'non-functional'
  | 'scale'
  | 'constraints'
  | 'deep-dive'

export interface InterviewerQuestion {
  id: string
  english: string
  portugueseNotes: string
  phase: InterviewerQuestionPhase
  suggestsProfileFields?: Array<
    | 'dau'
    | 'rpsEstimate'
    | 'needsRealtime'
    | 'needsSearch'
    | 'needsObjectStorage'
    | 'needsAsync'
    | 'consistency'
    | 'geo'
    | 'latencyMs'
    | 'peakMultiplier'
    | 'domain'
  >
  tags?: string[]
}

export const interviewerQuestions: InterviewerQuestion[] = [
  {
    id: 'open-clarify',
    english:
      'Before we design anything, what are the must-have features for the MVP versus nice-to-haves?',
    portugueseNotes:
      'Ajuda o candidato a fatiar escopo. No wizard, marque apenas o que for MVP.',
    phase: 'opening',
    tags: ['scope', 'mvp'],
  },
  {
    id: 'users-actors',
    english: 'Who are the primary actors and what are their top three user journeys?',
    portugueseNotes:
      'Identifica clients (web/mobile) e fluxos que guiam APIs e dados.',
    phase: 'functional',
    tags: ['actors', 'journeys'],
  },
  {
    id: 'read-write-mix',
    english: 'Is this workload read-heavy, write-heavy, or roughly balanced?',
    portugueseNotes:
      'Influencia cache, réplicas e escolha de datastore. Conecte ao capacity calculator.',
    phase: 'scale',
    suggestsProfileFields: ['rpsEstimate'],
    tags: ['capacity'],
  },
  {
    id: 'dau-peak',
    english:
      'What daily active users should we assume, and how spiky is traffic at peak?',
    portugueseNotes:
      'Preenche DAU e peakMultiplier no perfil de requisitos do decision engine.',
    phase: 'scale',
    suggestsProfileFields: ['dau', 'peakMultiplier'],
    tags: ['dau', 'peak'],
  },
  {
    id: 'latency-slo',
    english: 'What latency SLO matters most for the user-facing path (p50/p99)?',
    portugueseNotes:
      'Latência baixa sugere cache, CDN e cuidado com hops síncronos.',
    phase: 'non-functional',
    suggestsProfileFields: ['latencyMs'],
    tags: ['slo', 'latency'],
  },
  {
    id: 'consistency-invariants',
    english:
      'Which invariants require strong consistency, and where is eventual consistency acceptable?',
    portugueseNotes:
      'Mapeia consistency: strong → SQL; eventual → documentos/caches com lag explícito.',
    phase: 'non-functional',
    suggestsProfileFields: ['consistency'],
    tags: ['consistency'],
  },
  {
    id: 'realtime',
    english: 'Do we need realtime updates, or is request/response with polling enough?',
    portugueseNotes:
      'Se sim, aciona needsRealtime (WebSockets/SSE) no recommendation engine.',
    phase: 'functional',
    suggestsProfileFields: ['needsRealtime'],
    tags: ['realtime'],
  },
  {
    id: 'search',
    english: 'Is full-text search or relevance ranking a first-class requirement?',
    portugueseNotes:
      'Marca needsSearch → search-engine dedicado em vez de LIKE no OLTP.',
    phase: 'functional',
    suggestsProfileFields: ['needsSearch'],
    tags: ['search'],
  },
  {
    id: 'media-blobs',
    english: 'Will users upload or stream large media files?',
    portugueseNotes:
      'Marca needsObjectStorage e geralmente CDN; não guarde blobs no SQL.',
    phase: 'functional',
    suggestsProfileFields: ['needsObjectStorage'],
    tags: ['media', 'storage'],
  },
  {
    id: 'async-work',
    english:
      'Which operations can be asynchronous from the user request (email, encoding, settlements)?',
    portugueseNotes:
      'Marca needsAsync → filas e background workers.',
    phase: 'functional',
    suggestsProfileFields: ['needsAsync'],
    tags: ['async'],
  },
  {
    id: 'geo',
    english: 'Are users concentrated in one region, or do we need a global footprint?',
    portugueseNotes:
      'geo=multi sugere CDN, multi-AZ e eventualmente multi-region.',
    phase: 'constraints',
    suggestsProfileFields: ['geo'],
    tags: ['geo'],
  },
  {
    id: 'availability',
    english: 'What availability target and downtime budget are we designing for?',
    portugueseNotes:
      'Conecta a Multi-AZ, backups e discussão de RPO/RTO — sem overengineering.',
    phase: 'non-functional',
    tags: ['availability', 'ha'],
  },
  {
    id: 'security',
    english: 'What authentication and authorization model do tenants and roles require?',
    portugueseNotes:
      'Lembra authn na borda e authz no serviço dono do recurso (evitar só checkbox no gateway).',
    phase: 'constraints',
    tags: ['security'],
  },
  {
    id: 'failure-injection',
    english:
      'If the primary dependency fails for five minutes, what user-visible behavior is acceptable?',
    portugueseNotes:
      'Empurra circuit breaker, fallbacks e estados pending — ótimo deep-dive.',
    phase: 'deep-dive',
    tags: ['failures'],
  },
  {
    id: 'domain-hint',
    english: 'Is this closer to social, commerce, streaming, fintech, or messaging?',
    portugueseNotes:
      'Preenche domain (ex.: stream) para regras extras do decision engine e exemplos didáticos.',
    phase: 'opening',
    suggestsProfileFields: ['domain'],
    tags: ['domain'],
  },
  {
    id: 'success-metrics',
    english: 'How will we know in production that this design is working?',
    portugueseNotes:
      'Puxa observability: RPS, p99, queue lag, error budget — fecha o loop do wizard.',
    phase: 'deep-dive',
    tags: ['metrics', 'validation'],
  },
]

export function getInterviewerQuestionById(
  id: string,
): InterviewerQuestion | undefined {
  return interviewerQuestions.find((q) => q.id === id)
}

export function interviewerQuestionsByPhase(
  phase: InterviewerQuestionPhase,
): InterviewerQuestion[] {
  return interviewerQuestions.filter((q) => q.phase === phase)
}

/**
 * Progressive offline hints per challenge for the AI mentor deterministic fallback.
 */
export const challengeHintLevels: Record<string, string[]> = {
  'url-shortener': [
    'Comece pelo mapping short→long em KV/SQL simples e um path de redirect barato.',
    'Separe analytics do hot path: enqueue cliques em vez de escrever síncrono no redirect.',
    'Discuta geração de IDs (counter+base62 vs hash) e colisões sob create bursts.',
  ],
  ecommerce: [
    'MVP: modular monolith + SQL para checkout/estoque; CDN para imagens.',
    'Em escala: cache-aside no catálogo, search dedicado, replicas para reads.',
    'Correctness: idempotency keys + reserva de estoque em TX; outbox para eventos.',
  ],
  messaging: [
    'Modele conexões WebSocket e fan-out por shard de usuário/conversa.',
    'Histórico particionado; mídia em object storage + CDN.',
    'Grupos grandes: fan-out on write vs pull — justifique o híbrido.',
  ],
  'video-streaming': [
    'Playback deve sair de CDN/object storage, nunca do app server.',
    'Encoding é pipeline async com filas/workers.',
    'Discuta hit ratio, multi-bitrate e custo de egress.',
  ],
  'ride-sharing': [
    'Geo-index (geohash) e locality por cidade/célula antes de um stream global.',
    'Assignment precisa de lock/idempotência para evitar double-dispatch.',
    'Updates de GPS são write-heavy: isole do path de matching.',
  ],
  'banking-payments': [
    'Correctness first: ledger ACID, idempotency, audit trail.',
    'Retries sem chave = dinheiro duplicado; modele estados pending/posted.',
    'PSP falho: reconciliação async + compensações seguras.',
  ],
  'notification-system': [
    'Ingestão → fila por canal/prioridade → workers com rate limit do provider.',
    'Preferências e quiet hours antes do send.',
    'DLQ + replay para poison templates/providers.',
  ],
  'distributed-rate-limiter': [
    'Defina a chave (user/tenant/IP) e o algoritmo (token bucket/sliding window).',
    'Contadores atômicos em Redis; discuta falha do store (fail-open vs closed).',
    'Limites globais vs regionais: precisão vs latência.',
  ],
  'social-feed': [
    'Hybrid fan-out: precompute para users normais, pull para celebrities.',
    'Não faça join de follows no request path da home timeline.',
    'Counters e ranking: async e aproximados quando possível.',
  ],
  'rag-platform': [
    'Ingestão async: chunk → embed → upsert no vector store.',
    'ACL no retrieve, não só no LLM prompt.',
    'LLM gateway para custo/fallback; planeje reindex quando o modelo muda.',
  ],
}
