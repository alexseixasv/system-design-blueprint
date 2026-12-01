import fs from 'node:fs'
import path from 'node:path'

const root = 'frontend/src/data'
fs.mkdirSync(root, { recursive: true })

const comps = [
  ['web-client', 'Web Client', 'clients', 1, 'Interface web do usuário', 'Entregar UX no browser'],
  ['mobile-client', 'Mobile Client', 'clients', 1, 'App mobile nativo ou hybrid', 'Acesso mobile com constraints de rede'],
  ['dns', 'DNS', 'networking', 2, 'Resolve nomes para IPs', 'Descoberta e roteamento inicial'],
  ['cdn', 'CDN', 'networking', 2, 'Cache de conteúdo na edge', 'Latência global de estáticos/vídeo'],
  ['waf', 'WAF', 'security', 2, 'Filtro de tráfego HTTP malicioso', 'Proteção de borda contra ataques comuns'],
  ['load-balancer', 'Load Balancer', 'networking', 2, 'Distribui tráfego entre instâncias', 'Escala horizontal e HA'],
  ['api-gateway', 'API Gateway', 'apis', 3, 'Entrada única para APIs', 'Roteamento, auth, rate limit, BFF'],
  ['reverse-proxy', 'Reverse Proxy', 'networking', 3, 'Proxy reverso na frente dos serviços', 'TLS termination e roteamento'],
  ['rate-limiter', 'Rate Limiter', 'security', 3, 'Limita taxa de requests', 'Proteção contra abuso e noisy neighbors'],
  ['authentication', 'Authentication', 'security', 3, 'Verifica identidade', 'Login, tokens, identidade'],
  ['authorization', 'Authorization', 'security', 3, 'Verifica permissões', 'Controle de acesso fino'],
  ['monolith', 'Monolith', 'compute', 4, 'Deploy único coeso', 'Simplicidade operacional inicial'],
  ['modular-monolith', 'Modular Monolith', 'compute', 4, 'Monólito com boundaries claros', 'Evolução sem microservices prematuros'],
  ['microservices', 'Microservices', 'compute', 4, 'Serviços independentes por domínio', 'Escala e deploy independentes'],
  ['serverless-functions', 'Serverless Functions', 'compute', 4, 'Funções event-driven gerenciadas', 'Cargas esporádicas e burst'],
  ['containers', 'Containers', 'infrastructure', 8, 'Empacotamento portátil de runtime', 'Deploy consistente'],
  ['auto-scaling', 'Auto Scaling', 'infrastructure', 8, 'Ajusta capacidade automaticamente', 'Tráfego variável'],
  ['application-server', 'Application Server', 'compute', 4, 'Executa lógica de negócio', 'Core do request path'],
  ['redis', 'Redis', 'caching', 6, 'Store in-memory versátil', 'Cache, locks, estruturas rápidas'],
  ['distributed-cache', 'Distributed Cache', 'caching', 6, 'Cache compartilhado entre nós', 'Reduzir carga de leituras'],
  ['cache-aside', 'Cache-Aside', 'caching', 6, 'Padrão de preenchimento de cache', 'Controle explícito de invalidação'],
  ['sql-database', 'SQL Database', 'databases', 7, 'Banco relacional ACID', 'Invariantes transacionais'],
  ['document-database', 'Document Database', 'databases', 7, 'Documentos flexíveis', 'Modelos evolutivos e hierárquicos'],
  ['key-value-database', 'Key-Value Database', 'databases', 7, 'Lookup por chave', 'Sessões e acessos simples de alta taxa'],
  ['wide-column-database', 'Wide-Column Database', 'databases', 7, 'Colunas amplas e partições', 'Write-heavy em grande escala'],
  ['graph-database', 'Graph Database', 'databases', 7, 'Relações como cidadãs de primeira classe', 'Grafos sociais e recomendações'],
  ['time-series-database', 'Time-Series Database', 'databases', 7, 'Séries temporais', 'Métricas e telemetria'],
  ['vector-database', 'Vector Database', 'databases', 7, 'Similaridade vetorial', 'RAG e embeddings'],
  ['read-replicas', 'Read Replicas', 'databases', 7, 'Cópias de leitura', 'Aliviar read saturation'],
  ['sharding', 'Sharding', 'databases', 7, 'Particionamento horizontal por chave', 'Escala além de um nó'],
  ['partitioning', 'Partitioning', 'databases', 7, 'Partições lógicas/físicas', 'Gerenciar datasets grandes'],
  ['object-storage', 'Object Storage', 'storage', 7, 'Blobs e arquivos', 'Mídia e backups'],
  ['search-engine', 'Search Engine', 'storage', 7, 'Índice invertido / full-text', 'Busca e relevance ranking'],
  ['message-queue', 'Message Queue', 'communication', 5, 'Fila de mensagens', 'Desacoplar produtores/consumidores'],
  ['event-streaming', 'Event Streaming', 'communication', 5, 'Log de eventos ordenado', 'Replay e pipelines'],
  ['pub-sub', 'Pub/Sub', 'communication', 5, 'Fan-out de mensagens', 'Notificações e fanout'],
  ['background-workers', 'Background Workers', 'compute', 5, 'Processamento assíncrono', 'Jobs longos fora do request path'],
  ['websockets', 'WebSockets', 'communication', 5, 'Canal bidirecional persistente', 'Chat e colaboração realtime'],
  ['sse', 'SSE', 'communication', 5, 'Server-Sent Events', 'Updates server→client simples'],
  ['circuit-breaker', 'Circuit Breaker', 'infrastructure', 8, 'Interrompe chamadas a dependência doente', 'Isolar falhas em cascata'],
  ['retry-with-backoff', 'Retry with Backoff', 'infrastructure', 8, 'Retentativas com espera', 'Falhas transitórias'],
  ['idempotency', 'Idempotency', 'apis', 4, 'Mesmo request não duplica efeito', 'Pagamentos e retries'],
  ['saga', 'Saga', 'communication', 5, 'Transação distribuída coordenada', 'Workflows multi-serviço'],
  ['transactional-outbox', 'Transactional Outbox', 'communication', 5, 'Publicação confiável de eventos', 'Evitar dual-write'],
  ['dead-letter-queue', 'Dead Letter Queue', 'communication', 5, 'Quarentena de mensagens falhas', 'Operar poison messages'],
  ['distributed-tracing', 'Distributed Tracing', 'observability', 8, 'Rastreio de requests distribuídos', 'Debug cross-service'],
  ['metrics', 'Metrics', 'observability', 8, 'Sinais numéricos agregados', 'SLIs e alertas'],
  ['logging', 'Logging', 'observability', 8, 'Eventos textuais estruturados', 'Diagnóstico'],
  ['observability', 'Observability', 'observability', 8, 'Métricas + logs + traces', 'Operar com evidência'],
  ['backups', 'Backups', 'infrastructure', 8, 'Cópias de recuperação', 'Durabilidade operacional'],
  ['multi-az', 'Multi-AZ', 'infrastructure', 8, 'Alta disponibilidade entre zonas', 'Sobreviver falha de AZ'],
  ['multi-region', 'Multi-Region', 'infrastructure', 8, 'Presença em múltiplas regiões', 'DR e latência global'],
  ['disaster-recovery', 'Disaster Recovery', 'infrastructure', 8, 'Plano de recuperação', 'Continuidade de negócio'],
  ['llm-gateway', 'LLM Gateway', 'ai', 4, 'Proxy/policy para LLMs', 'Controle de custo e safety'],
  ['embedding-service', 'Embedding Service', 'ai', 4, 'Gera embeddings', 'Indexação semântica'],
]

const cloudIds = new Set([
  'dns',
  'cdn',
  'waf',
  'load-balancer',
  'api-gateway',
  'sql-database',
  'object-storage',
  'message-queue',
  'redis',
  'search-engine',
  'auto-scaling',
])

const cloudMap = {
  dns: { aws: 'Route 53', azure: 'Azure DNS', gcp: 'Cloud DNS' },
  cdn: { aws: 'CloudFront', azure: 'Azure CDN / Front Door', gcp: 'Cloud CDN' },
  waf: { aws: 'AWS WAF', azure: 'Azure WAF', gcp: 'Cloud Armor' },
  'load-balancer': { aws: 'ELB/ALB/NLB', azure: 'Azure Load Balancer', gcp: 'Cloud Load Balancing' },
  'api-gateway': { aws: 'API Gateway', azure: 'API Management', gcp: 'API Gateway' },
  'sql-database': { aws: 'RDS / Aurora', azure: 'Azure SQL / Flexible Server', gcp: 'Cloud SQL / Spanner' },
  'object-storage': { aws: 'S3', azure: 'Blob Storage', gcp: 'Cloud Storage' },
  'message-queue': { aws: 'SQS', azure: 'Service Bus / Storage Queues', gcp: 'Cloud Tasks / Pub/Sub' },
  redis: { aws: 'ElastiCache', azure: 'Azure Cache for Redis', gcp: 'Memorystore' },
  'search-engine': { aws: 'OpenSearch', azure: 'AI Search', gcp: 'Vertex AI Search / Elastic on GKE' },
  'auto-scaling': { aws: 'Auto Scaling Groups', azure: 'VMSS / AKS HPA', gcp: 'MIG / GKE HPA' },
}

let out = `import type {
  ArchitectureCategory,
  ArchitectureComponent,
  ArchitectureLayer,
} from '@/types/architecture'

export const architectureComponents: ArchitectureComponent[] = [
`

for (const [id, name, category, layer, summary, problem] of comps) {
  const cloud = cloudIds.has(id)
    ? `,
    cloudEquivalents: ${JSON.stringify(cloudMap[id])}`
    : ''
  out += `  {
    id: '${id}',
    name: '${name}',
    category: '${category}' as ArchitectureCategory,
    layer: ${layer} as ArchitectureLayer,
    summary: '${summary}',
    problemSolved: '${problem}',
    whenToUse: [
      'Quando o problema "${problem}" é real e mensurável nos requisitos',
      'Quando o benefício supera o custo operacional',
    ],
    whenNotToUse: [
      'Quando um design mais simples ainda atende aos requisitos',
      'Quando o time não consegue operar o componente com segurança',
    ],
    advantages: [
      'Endereça um bottleneck específico de forma explícita',
      'Cria vocabulário claro para discutir trade-offs na entrevista',
    ],
    disadvantages: [
      'Adiciona complexidade operacional e de falha',
      'Pode ser prematuro em baixa escala ou requisitos incertos',
    ],
    alternatives: [
      'Otimizar o componente existente antes de adicionar outro',
      'Adiar a introdução até surgir evidência de bottleneck',
    ],
    interviewQuestions: [
      'What problem does ${name} solve in this design?',
      'When would you avoid introducing ${name}?',
      'What are the failure modes of ${name}?',
    ],
    tags: ['${category}', '${id}']${cloud},
  },
`
}

out += `]

export function getComponentById(id: string) {
  return architectureComponents.find((c) => c.id === id)
}

export function componentsByCategory(category: ArchitectureCategory) {
  return architectureComponents.filter((c) => c.category === category)
}

export function componentsByLayer(layer: ArchitectureLayer) {
  return architectureComponents.filter((c) => c.layer === layer)
}
`

fs.writeFileSync(path.join(root, 'components.ts'), out)
console.log('wrote components', comps.length)