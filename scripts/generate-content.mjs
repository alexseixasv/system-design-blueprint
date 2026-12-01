import fs from 'node:fs'
import path from 'node:path'

const root = 'frontend/src/data'
fs.mkdirSync(root, { recursive: true })

const decisions = [
  ['high-request-volume', 'Alto volume de requests', 'Load Balancer e Horizontal Scaling', 'Distribui carga e permite adicionar instâncias', ['Tráfego supera capacidade de uma instância'], ['Baixa escala onde um nó basta'], ['Mais nós = mais complexidade operacional'], ['LB misconfig, uneven shards'], ['Vertical scaling temporário'], ['ALB', 'NGINX', 'Envoy']],
  ['cacheable-reads', 'Leituras repetidas cacheáveis', 'Distributed Cache', 'Reduz latência e carga no DB para hot keys', ['Dados podem ficar stale por um TTL aceitável'], ['Writes dominantes ou dados altamente mutáveis'], ['Invalidação difícil; cache stampede'], ['Cache inconsistente, hot partition'], ['CDN para estáticos', 'Read replicas'], ['Redis', 'Memcached']],
  ['db-read-saturation', 'Saturação de leitura no database', 'Read Replicas', 'Offload de reads para réplicas', ['Workload majoritariamente read-heavy'], ['Precisa de strong read-after-write em todos os paths'], ['Replication lag'], ['Replica stale reads'], ['Cache', 'CQRS'], ['Postgres replicas', 'Aurora Reader']],
  ['db-write-saturation', 'Saturação de escrita no database', 'Write Optimization e Partitioning', 'Reduz contenção e aumenta throughput de writes', ['Writes concentrados em poucas tabelas/hot keys'], ['Dataset pequeno e write rate baixo'], ['Complexidade de rebalance e cross-partition txs'], ['Hot partitions'], ['Batching', 'Queues'], ['Partitioning', 'Sharding']],
  ['large-datasets', 'Datasets muito grandes', 'Partitioning ou Sharding', 'Permite escalar storage/compute horizontalmente', ['Dados não cabem confortavelmente em um nó'], ['Volume ainda gerenciável com vertical scaling'], ['Queries cross-shard caras'], ['Shard key ruim'], ['Archival', 'Tiered storage'], ['Vitess', 'CockroachDB']],
  ['global-static', 'Conteúdo estático global', 'CDN', 'Serve perto do usuário e protege origin', ['Assets/vídeo com alta localidade de leitura'], ['Conteúdo 100% dinâmico personalizado'], ['Cache invalidation e custo de egress'], ['Origin shield miss storm'], ['Edge compute', 'Regional origins'], ['CloudFront', 'Fastly']],
  ['long-running', 'Processamento demorado', 'Queue e Workers', 'Tira trabalho pesado do request/response', ['Jobs > latency budget do HTTP'], ['Trabalho sempre curto e síncrono'], ['At-least-once delivery exige idempotência'], ['Backlog infinito'], ['Workflow engines'], ['SQS', 'RabbitMQ']],
  ['domain-events', 'Propagação de eventos de domínio', 'Event-Driven Architecture', 'Desacopla bounded contexts', ['Múltiplos consumidores interessados no mesmo fato'], ['Um único serviço monólito simples'], ['Complexidade de ordering e evolução de schemas'], ['Event storms'], ['Request/response sync'], ['Kafka', 'NATS']],
  ['realtime-bidi', 'Comunicação bidirecional realtime', 'WebSockets', 'Canal persistente client↔server', ['Chat, colaboração, jogos leves'], ['Updates ocasionais server→client'], ['Afinidade de conexão e scaling sticky'], ['Fan-out caro'], ['SSE', 'Polling curto'], ['Socket.IO', 'API Gateway WS']],
  ['realtime-push', 'Notificações server→client', 'SSE', 'Push simples sobre HTTP', ['Updates unidirecionais'], ['Precisa de upload contínuo do client'], ['Proxies e buffering'], ['Reconexão'], ['WebHooks', 'WebSockets'], ['EventSource']],
  ['acid-invariants', 'Invariantes de negócio transacionais', 'Relational Database e ACID', 'Garante consistência forte local', ['Invariantes cruzam múltiplas rows/tabelas'], ['Dados eventualmente consistentes são aceitáveis'], ['Escalabilidade write vertical'], ['Lock contention'], ['Saga + compensations'], ['PostgreSQL', 'MySQL']],
  ['document-access', 'Acesso document-oriented flexível', 'Document Database', 'Modela agregados flexíveis', ['Documentos naturalmente hierárquicos'], ['Joins complexos frequentes e multi-record txs'], ['Modelagem errada cria documentos gigantes'], ['Unbounded arrays'], ['SQL JSON', 'KV store'], ['MongoDB', 'DynamoDB docs']],
  ['full-text', 'Full-text search', 'Search Engine', 'Ranking e indexação textual', ['Search é requisito central de produto'], ['Filtros simples por igualdade bastam'], ['Index lag e dual write'], ['Index desatualizado'], ['DB LIKE (só protótipo)'], ['Elasticsearch', 'OpenSearch']],
  ['large-binaries', 'Arquivos binários grandes', 'Object Storage', 'Armazena blobs baratos e duráveis', ['Imagens, vídeos, backups'], ['Metadados relacionais pequenos'], ['Consistency de metadata vs objeto'], ['Orphan objects'], ['FS em bloco (raro em web scale)'], ['S3', 'GCS']],
  ['unpredictable-traffic', 'Tráfego imprevisível', 'Auto Scaling e Queues', 'Absorve spikes com elasticidade e buffering', ['Picos reais e custo de overprovision alto'], ['Carga estável previsível'], ['Cold start / scaling delay'], ['Thrashing'], ['Provisionamento fixo + queue'], ['HPA', 'ASG']],
  ['external-failures', 'Falhas de serviços externos', 'Circuit Breaker e Bounded Retries', 'Evita cascata e overload', ['Dependências instáveis'], ['Falhas puramente locais sem I/O remoto'], ['False opens; fallback degradado'], ['Retry storms'], ['Bulkheads', 'Timeouts'], ['Resilience4j', 'Envoy']],
  ['duplicate-delivery', 'Entrega duplicada de mensagens', 'Idempotency', 'Garante efeito único sob retry', ['At-least-once messaging ou client retries'], ['Exactly-once end-to-end verdadeiro (raro)'], ['Requer chave e storage de dedupe'], ['Key collision'], ['Inbox table'], ['Idempotency-Key']],
  ['distributed-txs', 'Transações de negócio distribuídas', 'Saga Pattern', 'Coordena passos com compensações', ['Workflow atravessa múltiplos serviços'], ['Tudo cabe em uma transação local'], ['Complexidade e estados parciais'], ['Compensação falha'], ['Transactional outbox + choreography'], ['Temporal', 'Camunda']],
  ['reliable-events', 'Publicação confiável de eventos', 'Transactional Outbox', 'Evita dual-write DB/broker', ['Estado e evento precisam ser atômicos'], ['Evento best-effort aceitável'], ['Relay/outbox processing lag'], ['Poison outbox rows'], ['CDC'], ['Debezium']],
  ['excessive-client', 'Requests excessivos do client', 'Rate Limiting', 'Protege disponibilidade e fairness', ['APIs públicas ou multi-tenant'], ['Tráfego interno totalmente confiável'], ['Falsos positivos em NAT/shared IPs'], ['Throttle injusto'], ['Quotas', 'WAF'], ['Token bucket']],
  ['data-loss', 'Prevenção de perda de dados', 'Backups e Replication', 'Recuperação e redundância', ['Durabilidade é requisito'], ['Dados efêmeros descartáveis'], ['RPO/RTO vs custo'], ['Backup nunca testado'], ['PITR'], ['Snapshots', 'WAL']],
  ['distributed-debug', 'Debug em sistemas distribuídos', 'Distributed Tracing', 'Correlaciona spans entre serviços', ['Múltiplos serviços no request path'], ['Monólito único simples'], ['Amostragem e overhead'], ['Traces incompletos'], ['Correlation IDs em logs'], ['OpenTelemetry']],
  ['az-failure', 'Falhas de Availability Zone', 'Multi-AZ', 'Mantém disponibilidade sob falha zonal', ['SLA alto em uma região'], ['Ambiente single-node aceitável'], ['Custo e complexidade de rede'], ['Quorum loss'], ['Warm standby'], ['Multi-AZ RDS', 'Regional MIG']],
  ['regional-dr', 'Disaster recovery regional', 'Multi-Region Strategy', 'Continuidade se uma região cai', ['Requisito de DR/geo latency'], ['Single-region atende RTO/RPO'], ['Replication conflict e custo'], ['Split brain'], ['Pilot light / warm standby'], ['Route 53 failover']],
]

let matrix = `import type { DecisionMatrixRow } from '@/types/architecture'

export const decisionMatrix: DecisionMatrixRow[] = [
`

for (const [id, problem, solution, why, pre, notUse, trade, fail, alt, tech] of decisions) {
  matrix += `  {
    id: '${id}',
    problem: ${JSON.stringify(problem)},
    solution: ${JSON.stringify(solution)},
    whyItHelps: ${JSON.stringify(why)},
    preconditions: ${JSON.stringify(pre)},
    whenNotToUse: ${JSON.stringify(notUse)},
    tradeOffs: ${JSON.stringify(trade)},
    failureModes: ${JSON.stringify(fail)},
    alternatives: ${JSON.stringify(alt)},
    technologies: ${JSON.stringify(tech)},
  },
`
}
matrix += `]

export function searchDecisionMatrix(query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return decisionMatrix
  return decisionMatrix.filter((row) =>
    [row.problem, row.solution, row.whyItHelps, ...row.technologies, ...row.tags ?? []].join(' ').toLowerCase().includes(q),
  )
}
`
// fix tags reference - DecisionMatrixRow may not have tags
matrix = matrix.replace(', ...row.tags ?? []', '')

fs.writeFileSync(path.join(root, 'decision-matrix.ts'), matrix)

const challengeDefs = [
  ['url-shortener', 'URL Shortener', 'junior', 'Projete um encurtador de URLs'],
  ['ecommerce', 'E-commerce Platform', 'mid', 'Projete uma plataforma de e-commerce'],
  ['messaging', 'WhatsApp-like Messaging System', 'senior', 'Projete um sistema de mensagens estilo WhatsApp'],
  ['streaming', 'Netflix-like Video Streaming', 'senior', 'Projete uma plataforma de streaming de vídeo'],
  ['ridesharing', 'Uber-like Ride Sharing', 'senior', 'Projete um sistema de ride sharing'],
  ['banking', 'Banking and Payment System', 'staff', 'Projete um sistema bancário/pagamentos'],
  ['notifications', 'Notification System', 'mid', 'Projete um sistema de notificações multi-canal'],
  ['rate-limiter', 'Distributed Rate Limiter', 'mid', 'Projete um rate limiter distribuído'],
  ['social-feed', 'Social Media Feed', 'senior', 'Projete um feed social'],
  ['rag-platform', 'AI-Powered RAG Platform', 'senior', 'Projete uma plataforma RAG com LLMs'],
]

let challenges = `import type { Challenge, ChallengeRound } from '@/types/architecture'

export const challenges: Challenge[] = [
`

for (const [id, title, difficulty, statement] of challengeDefs) {
  challenges += `  {
    id: '${id}',
    title: '${title}',
    difficulty: '${difficulty}',
    problemStatement: '${statement} capaz de atender requisitos funcionais e não funcionais típicos de entrevista.',
    businessContext: 'Contexto educacional de entrevista internacional de System Design. Foque em raciocínio, não em vendor lock-in.',
    functionalRequirements: [
      'Permitir as operações principais do domínio',
      'Expor APIs claras para clientes',
      'Persistir estado crítico com modelo de dados explícito',
    ],
    nonFunctionalRequirements: [
      'Definir latency budget e availability target',
      'Discutir consistency requirements',
      'Considerar failure modes e observabilidade',
    ],
    capacityAssumptions: [
      'Declare DAU, requests/user e peak multiplier explicitamente',
      'Separe average RPS de peak RPS',
    ],
    interviewerQuestions: [
      'What are the functional and non-functional requirements?',
      'How would you estimate capacity?',
      'Where is the first bottleneck as traffic grows?',
      'What consistency model do you choose and why?',
    ],
    progressiveConstraints: [
      'Comece com a arquitetura mais simples possível',
      'Adicione componentes somente com bottleneck justificado',
      'Considere falhas de dependências externas',
    ],
    expectedConsiderations: [
      'API e data model',
      'Storage choices amarradas a access patterns',
      'Caching apenas onde houver locality',
      'Async processing quando latency budget exigir',
    ],
    commonMistakes: [
      'Começar com microservices sem requisito',
      'Ignorar estimativas de capacidade',
      'Assumir que cache resolve qualquer problema de DB',
      'Não discutir idempotência em retries',
    ],
    tradeOffs: [
      'Simplicidade operacional vs elasticidade',
      'Consistency vs availability/latency',
      'Custo vs headroom de capacidade',
    ],
  },
`
}

challenges += `]

export const ecommerceProgressiveRounds: ChallengeRound[] = [
  {
    round: 1,
    title: '1.000 DAU',
    description: 'MVP local com tráfego baixo.',
    constraints: ['Monólito modular é aceitável', 'Um SQL database pode bastar', 'Evite overengineering'],
    capacityHint: 'DAU=1_000; foque em correctness e simplicidade.',
  },
  {
    round: 2,
    title: '1 milhão de DAU',
    description: 'Crescimento forte de leitura e escrita.',
    constraints: ['Considere cache e read replicas', 'Separe browse path de checkout path se necessário'],
    capacityHint: 'Estime peak RPS e DB read RPS após cache.',
  },
  {
    round: 3,
    title: 'Black Friday',
    description: 'Spike significativo de tráfego.',
    constraints: ['Auto scaling e filas para checkout', 'Proteção com rate limiting', 'Degradação graciosa do catálogo'],
    capacityHint: 'Aumente peak multiplier drasticamente.',
  },
  {
    round: 4,
    title: 'Expansão global',
    description: 'Usuários em múltiplas regiões.',
    constraints: ['CDN para estáticos', 'Discuta multi-region e latency', 'Consistency cross-region explícita'],
    capacityHint: 'Latência de rede e data residency entram no desenho.',
  },
  {
    round: 5,
    title: 'Overselling e pagamentos duplicados',
    description: 'Corridas de estoque e retries de pagamento.',
    constraints: ['Idempotency keys', 'Reservas de estoque', 'Invariantes ACID no núcleo crítico'],
    capacityHint: 'Correctness > throughput neste round.',
  },
  {
    round: 6,
    title: 'Falhas do provedor de pagamento',
    description: 'Outages e processamento assíncrono.',
    constraints: ['Filas, retries com backoff, circuit breaker', 'Outbox para eventos de pedido', 'DLQ e observabilidade'],
    capacityHint: 'Modele backlog e tempo de recuperação.',
  },
]

export function getChallengeById(id: string) {
  return challenges.find((c) => c.id === id)
}
`

fs.writeFileSync(path.join(root, 'challenges.ts'), challenges)

fs.writeFileSync(
  path.join(root, 'interview-phrases.ts'),
  `import type { InterviewPhrase } from '@/types/architecture'

export const interviewPhrases: InterviewPhrase[] = [
  {
    id: 'clarify-reqs',
    phase: 'Requirements Gathering',
    english: 'Before jumping into the architecture, I would like to clarify the functional and non-functional requirements.',
    portugueseExplanation: 'Sinaliza maturidade: você não desenha no escuro.',
  },
  {
    id: 'state-assumptions',
    phase: 'Requirements Gathering',
    english: 'I will state my assumptions explicitly so we can adjust them if needed.',
    portugueseExplanation: 'Transforma ambiguidades em assumptions auditáveis.',
  },
  {
    id: 'start-simple',
    phase: 'High-Level Design',
    english: 'Based on these assumptions, I would start with the simplest architecture that satisfies the requirements.',
    portugueseExplanation: 'Evita overengineering e mostra julgamento.',
  },
  {
    id: 'bottleneck',
    phase: 'Deep Dive and Scaling',
    english: 'The first bottleneck I expect is on the read path of the primary database as QPS grows.',
    portugueseExplanation: 'Conecta estimativa a uma decisão de scaling.',
  },
  {
    id: 'tradeoff',
    phase: 'Trade-offs and Conclusion',
    english: 'The main trade-off here is between consistency, availability, and operational complexity.',
    portugueseExplanation: 'Fecha com trade-offs explícitos, não com certezas absolutas.',
  },
  {
    id: 'validate',
    phase: 'Trade-offs and Conclusion',
    english: 'I would validate this assumption through load testing and production metrics.',
    portugueseExplanation: 'Mostra que arquitetura é hipótese validável.',
  },
]
`,
)

fs.writeFileSync(
  path.join(root, 'checklist.ts'),
  `import type { ChecklistItem } from '@/types/architecture'

export const checklistItems: ChecklistItem[] = [
  { id: 'reqs', label: 'Requirements clarified', description: 'Funcionais e não funcionais alinhados com o entrevistador.' },
  { id: 'scope', label: 'Scope defined', description: 'O que está in/out foi dito em voz alta.' },
  { id: 'assumptions', label: 'Assumptions documented', description: 'Hipóteses explícitas e ajustáveis.' },
  { id: 'capacity', label: 'Capacity estimated', description: 'DAU, RPS, storage e downtime em ordem de grandeza.' },
  { id: 'apis', label: 'APIs identified', description: 'Endpoints/eventos principais e contratos.' },
  { id: 'data-model', label: 'Data model explained', description: 'Entidades, keys e access patterns.' },
  { id: 'hld', label: 'High-level architecture designed', description: 'Diagrama compreensível ponta a ponta.' },
  { id: 'bottlenecks', label: 'Bottlenecks identified', description: 'Onde quebra primeiro e por quê.' },
  { id: 'scaling', label: 'Scaling strategy explained', description: 'Como evoluir com tráfego/dados.' },
  { id: 'consistency', label: 'Consistency discussed', description: 'Strong vs eventual onde importa.' },
  { id: 'failures', label: 'Failure scenarios considered', description: 'DB down, spike, duplicates, partition.' },
  { id: 'security', label: 'Security considered', description: 'Authn/z, abuse, dados sensíveis.' },
  { id: 'observability', label: 'Observability considered', description: 'Metrics, logs, traces, SLOs.' },
  { id: 'tradeoffs', label: 'Trade-offs justified', description: 'Cada decisão relevante tem custo/benefício.' },
  { id: 'simplicity', label: 'Unnecessary complexity avoided', description: 'Nada foi adicionado só para impressionar.' },
]
`,
)

fs.writeFileSync(
  path.join(root, 'calculator-scenarios.ts'),
  `import type { CapacityInputs } from '@/utils/capacity'
import { defaultCapacityInputs } from '@/utils/capacity'

export interface CalculatorScenario {
  id: string
  name: string
  description: string
  inputs: CapacityInputs
}

export const calculatorScenarios: CalculatorScenario[] = [
  {
    id: 'startup',
    name: 'Startup MVP',
    description: 'Baixa escala, foque em simplicidade.',
    inputs: { ...defaultCapacityInputs, dailyActiveUsers: 1_000, peakMultiplier: 2, sustainedInstanceRps: 100 },
  },
  {
    id: 'mid-scale',
    name: 'Mid-scale SaaS',
    description: 'Centenas de milhares de DAU.',
    inputs: { ...defaultCapacityInputs, dailyActiveUsers: 500_000, peakMultiplier: 3 },
  },
  {
    id: 'black-friday',
    name: 'Black Friday Spike',
    description: 'Mesma base com peak agressivo.',
    inputs: { ...defaultCapacityInputs, dailyActiveUsers: 1_000_000, peakMultiplier: 12, cacheHitRatio: 0.85 },
  },
  {
    id: 'global-streaming',
    name: 'Global Streaming',
    description: 'Alto outbound e retenção longa.',
    inputs: {
      ...defaultCapacityInputs,
      dailyActiveUsers: 5_000_000,
      requestsPerUserPerDay: 40,
      peakMultiplier: 4,
      readPercentage: 95,
      writePercentage: 5,
      avgResponsePayloadBytes: 50_000,
      retentionDays: 730,
    },
  },
]
`,
)

fs.writeFileSync(
  path.join(root, 'interviewer-questions.ts'),
  `export interface InterviewerQuestion {
  id: string
  english: string
  portugueseExplanation: string
  topic: string
}

export const interviewerQuestions: InterviewerQuestion[] = [
  {
    id: 'q-dau',
    topic: 'Capacity',
    english: 'What is the expected daily active users and requests per user?',
    portugueseExplanation: 'Base para RPS e storage. Sem isso, qualquer diagrama é especulação.',
  },
  {
    id: 'q-rw',
    topic: 'Capacity',
    english: 'What is the read/write ratio, and are reads cacheable?',
    portugueseExplanation: 'Evita assumir que todo read pode ir para Redis.',
  },
  {
    id: 'q-latency',
    topic: 'NFR',
    english: 'What latency and availability targets should we optimize for?',
    portugueseExplanation: 'Define budget para sync vs async e Multi-AZ.',
  },
  {
    id: 'q-consistency',
    topic: 'NFR',
    english: 'Do we need strong consistency for any critical workflows?',
    portugueseExplanation: 'Pagamentos/estoque ≠ feed social.',
  },
  {
    id: 'q-geo',
    topic: 'Constraints',
    english: 'Is this single-region for now, or do we need a multi-region story?',
    portugueseExplanation: 'Multi-region cedo demais é um classic overengineering.',
  },
  {
    id: 'q-realtime',
    topic: 'Functional',
    english: 'Do we need realtime bidirectional communication, or are periodic updates enough?',
    portugueseExplanation: 'Escolhe WebSockets vs SSE vs polling com base em requisito real.',
  },
]
`,
)

fs.writeFileSync(
  path.join(root, 'predefined-architectures.ts'),
  `import type { PredefinedArchitecture } from '@/types/architecture'

export const predefinedArchitectures: PredefinedArchitecture[] = [
  {
    id: 'simple-web',
    name: 'Simple Web App',
    description: 'Cliente → API → App → SQL. Ponto de partida disciplinado.',
    nodes: [
      { id: 'n1', type: 'architectureNode', position: { x: 0, y: 80 }, data: { componentId: 'web-client', label: 'Web Client', category: 'clients' } },
      { id: 'n2', type: 'architectureNode', position: { x: 220, y: 80 }, data: { componentId: 'api-gateway', label: 'API Gateway', category: 'apis' } },
      { id: 'n3', type: 'architectureNode', position: { x: 440, y: 80 }, data: { componentId: 'application-server', label: 'App Server', category: 'compute' } },
      { id: 'n4', type: 'architectureNode', position: { x: 660, y: 80 }, data: { componentId: 'sql-database', label: 'SQL Database', category: 'databases' } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2', label: 'HTTPS' },
      { id: 'e2', source: 'n2', target: 'n3', label: 'REST' },
      { id: 'e3', source: 'n3', target: 'n4', label: 'SQL' },
    ],
  },
  {
    id: 'read-heavy',
    name: 'Read-Heavy with Cache',
    description: 'Adiciona CDN, LB, cache e read replica.',
    nodes: [
      { id: 'n1', type: 'architectureNode', position: { x: 0, y: 40 }, data: { componentId: 'web-client', label: 'Web Client', category: 'clients' } },
      { id: 'n2', type: 'architectureNode', position: { x: 200, y: 40 }, data: { componentId: 'cdn', label: 'CDN', category: 'networking' } },
      { id: 'n3', type: 'architectureNode', position: { x: 400, y: 40 }, data: { componentId: 'load-balancer', label: 'Load Balancer', category: 'networking' } },
      { id: 'n4', type: 'architectureNode', position: { x: 600, y: 40 }, data: { componentId: 'application-server', label: 'App Server', category: 'compute' } },
      { id: 'n5', type: 'architectureNode', position: { x: 800, y: 0 }, data: { componentId: 'redis', label: 'Redis', category: 'caching' } },
      { id: 'n6', type: 'architectureNode', position: { x: 800, y: 120 }, data: { componentId: 'sql-database', label: 'SQL Primary', category: 'databases' } },
      { id: 'n7', type: 'architectureNode', position: { x: 1000, y: 120 }, data: { componentId: 'read-replicas', label: 'Read Replica', category: 'databases' } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2', label: 'HTTPS' },
      { id: 'e2', source: 'n2', target: 'n3', label: 'HTTPS' },
      { id: 'e3', source: 'n3', target: 'n4', label: 'REST' },
      { id: 'e4', source: 'n4', target: 'n5', label: 'Cache Lookup' },
      { id: 'e5', source: 'n4', target: 'n6', label: 'SQL' },
      { id: 'e6', source: 'n6', target: 'n7', label: 'Replication' },
    ],
  },
  {
    id: 'async-orders',
    name: 'Async Order Processing',
    description: 'Checkout com fila, workers, outbox e object storage.',
    nodes: [
      { id: 'n1', type: 'architectureNode', position: { x: 0, y: 80 }, data: { componentId: 'web-client', label: 'Web Client', category: 'clients' } },
      { id: 'n2', type: 'architectureNode', position: { x: 200, y: 80 }, data: { componentId: 'api-gateway', label: 'API Gateway', category: 'apis' } },
      { id: 'n3', type: 'architectureNode', position: { x: 400, y: 80 }, data: { componentId: 'application-server', label: 'Order Service', category: 'compute' } },
      { id: 'n4', type: 'architectureNode', position: { x: 600, y: 0 }, data: { componentId: 'sql-database', label: 'Orders DB', category: 'databases' } },
      { id: 'n5', type: 'architectureNode', position: { x: 600, y: 160 }, data: { componentId: 'message-queue', label: 'Queue', category: 'communication' } },
      { id: 'n6', type: 'architectureNode', position: { x: 800, y: 160 }, data: { componentId: 'background-workers', label: 'Workers', category: 'compute' } },
      { id: 'n7', type: 'architectureNode', position: { x: 1000, y: 160 }, data: { componentId: 'object-storage', label: 'Invoices', category: 'storage' } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2', label: 'HTTPS' },
      { id: 'e2', source: 'n2', target: 'n3', label: 'REST' },
      { id: 'e3', source: 'n3', target: 'n4', label: 'SQL' },
      { id: 'e4', source: 'n3', target: 'n5', label: 'Publish' },
      { id: 'e5', source: 'n5', target: 'n6', label: 'Consume' },
      { id: 'e6', source: 'n6', target: 'n7', label: 'HTTPS' },
    ],
  },
]

export function getPredefinedArchitecture(id: string) {
  return predefinedArchitectures.find((a) => a.id === id)
}
`,
)

fs.writeFileSync(
  path.join(root, 'index.ts'),
  `export * from './lessons'
export * from './components'
export * from './decision-matrix'
export * from './challenges'
export * from './interview-phrases'
export * from './checklist'
export * from './calculator-scenarios'
export * from './predefined-architectures'
export * from './interviewer-questions'
`,
)

console.log('content generated')
