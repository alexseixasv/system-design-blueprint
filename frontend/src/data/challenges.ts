import type {
  Challenge,
  ProgressiveChallengeSeries,
} from '../types/architecture'

/**
 * Live challenges for classroom practice and AI mentor flows.
 */
export const challenges: Challenge[] = [
  {
    id: 'url-shortener',
    name: 'URL Shortener',
    difficulty: 'beginner',
    problemStatement:
      'Projete um encurtador de URLs que transforma links longos em códigos curtos e redireciona com baixa latência.',
    businessContext:
      'Startup de marketing precisa de links rastreáveis para campanhas, com analytics básicos de clique.',
    functionalRequirements: [
      'Criar short URL a partir de long URL',
      'Redirecionar HTTP 301/302 para o destino',
      'Opcional: expiração e custom alias',
      'Contagem aproximada de cliques',
    ],
    nonFunctionalRequirements: [
      'Leituras (redirect) >> escritas (create)',
      'Latência de redirect baixa (p99 < 50–100ms no edge)',
      'Alta disponibilidade do path de leitura',
      'Códigos uniqueness global',
    ],
    capacityAssumptions: [
      '100M redirects/dia no ano 2',
      '10M creates/mês',
      'Ratio read:write ~ 100:1 ou maior',
      'Peak 3–5× no horário de campanhas',
    ],
    interviewerQuestions: [
      'How do you generate unique short codes?',
      'Where do you store the mapping and why?',
      'How do you handle analytics without slowing redirects?',
    ],
    progressiveConstraints: [
      'Adicionar custom domains por tenant',
      'Bloquear phishing URLs',
      'Multi-region active-active redirects',
    ],
    expectedConsiderations: [
      'Key-value / cache para mapping quente',
      'Base62/hash vs counter + encoding',
      'Async pipeline para analytics',
      'CDN/edge caching de redirects populares',
    ],
    commonMistakes: [
      'Usar SQL com joins desnecessários no hot path',
      'Gerar colisões sem plano',
      'Contar cliques de forma síncrona no redirect',
    ],
    tradeOffs: [
      '301 vs 302 e cache de browser',
      'Exact click counts vs approximate',
      'SQL simples vs KV ultra-otimizado',
    ],
    tags: ['caching', 'kv', 'read-heavy'],
  },
  {
    id: 'ecommerce',
    name: 'E-commerce Platform',
    difficulty: 'intermediate',
    problemStatement:
      'Projete a plataforma de e-commerce (catálogo, carrinho, checkout e pedidos) que evolui com o crescimento de tráfego.',
    businessContext:
      'Varejista online em expansão; Black Friday e expansão global são riscos reais de receita.',
    functionalRequirements: [
      'Navegar catálogo e buscar produtos',
      'Carrinho e checkout',
      'Pagamentos via provedor externo',
      'Gestão de estoque e pedidos',
    ],
    nonFunctionalRequirements: [
      'Consistência forte em pagamento/estoque',
      'Disponibilidade alta no catálogo',
      'Picos sazonais extremos',
      'Auditoria de pedidos',
    ],
    capacityAssumptions: [
      'Começa em 1k DAU e cresce para milhões',
      'Read-heavy no catálogo; write bursts no checkout',
      'Imagens de produto servidas via CDN',
    ],
    interviewerQuestions: [
      'How do you prevent overselling?',
      'What is strongly consistent vs eventually consistent here?',
      'How does the design change for Black Friday?',
    ],
    progressiveConstraints: [
      '1k → 1M DAU',
      'Black Friday spike',
      'Global expansion',
      'No oversell + no duplicate charges',
      'Payment provider outages',
    ],
    expectedConsiderations: [
      'SQL para checkout/estoque',
      'Cache/CDN/search para catálogo',
      'Idempotency keys e outbox',
      'Filas para fulfillment',
    ],
    commonMistakes: [
      'Microserviços no dia 1',
      'Estoque só em cache',
      'Pagamento sem idempotência',
    ],
    tradeOffs: [
      'Reservar estoque cedo vs tarde',
      'Monólito modular vs serviços de checkout',
      'Active-active multi-region vs active-passive',
    ],
    tags: ['ecommerce', 'transactions', 'progressive'],
  },
  {
    id: 'messaging',
    name: 'WhatsApp-like Messaging',
    difficulty: 'advanced',
    problemStatement:
      'Projete um sistema de mensagens 1:1 e grupos com entrega em tempo quase real e histórico.',
    businessContext:
      'App de comunicação consumer com presença, media e dispositivos múltiplos.',
    functionalRequirements: [
      'Enviar/receber mensagens 1:1 e grupos',
      'Ack de entrega/leitura',
      'Sync multi-device',
      'Upload de mídia',
    ],
    nonFunctionalRequirements: [
      'Baixa latência de entrega online',
      'Fan-out eficiente para grupos',
      'Ordenação por conversa',
      'Retenção longa do histórico',
    ],
    capacityAssumptions: [
      'Centenas de milhões de mensagens/dia',
      'Conexões WebSocket persistentes em larga escala',
      'Mídia >> texto em bytes',
    ],
    interviewerQuestions: [
      'How do you fan-out to large groups?',
      'Online vs offline delivery?',
      'How do you store message history?',
    ],
    progressiveConstraints: [
      'Grupos de 1k+ membros',
      'E2E encryption constraints',
      'Multi-region users',
    ],
    expectedConsiderations: [
      'WebSockets + connection service',
      'Message queue/stream por shard de usuário',
      'Object storage para mídia',
      'Wide-column / partitioned stores',
    ],
    commonMistakes: [
      'Um único chat server stateful global',
      'SQL único sem particionamento para histórico',
      'Fan-out síncrono para grupos enormes',
    ],
    tradeOffs: [
      'Fan-out on write vs fan-out on read',
      'Exactly-once vs at-least-once UX',
      'Push vs pull sync',
    ],
    tags: ['realtime', 'chat', 'fan-out'],
  },
  {
    id: 'video-streaming',
    name: 'Netflix-like Video Streaming',
    difficulty: 'advanced',
    problemStatement:
      'Projete uma plataforma de streaming de vídeo sob demanda com catálogo, encoding e entrega global.',
    businessContext:
      'Serviço de entretenimento com picos no lançamento de títulos e audiência mundial.',
    functionalRequirements: [
      'Upload/ingest de títulos',
      'Transcoding multi-bitrate',
      'Playback com CDN',
      'Recomendações e resume watching',
    ],
    nonFunctionalRequirements: [
      'Startup time baixo',
      'Alta disponibilidade de playback',
      'Custo de bandwidth sob controle',
      'DRM/licenças',
    ],
    capacityAssumptions: [
      'Dezenas de milhões de DAU',
      'Tráfego fortemente read/bandwidth-heavy',
      'Encoding assíncrono em pipelines',
    ],
    interviewerQuestions: [
      'Where does CDN sit relative to origin?',
      'How do you handle popular title thundering herds?',
      'What is async in the ingest pipeline?',
    ],
    progressiveConstraints: [
      'Live streaming events',
      'Multi-audio/subtitles at scale',
      'Regional licensing restrictions',
    ],
    expectedConsiderations: [
      'Object storage + CDN',
      'Queues para encoding',
      'Metadata DB + search',
      'Open connect / edge caches',
    ],
    commonMistakes: [
      'Servir vídeo do app server',
      'Ignorar custo de egress',
      'Transcoding síncrono no upload request',
    ],
    tradeOffs: [
      'Pre-transcode vs just-in-time',
      'Hit ratio vs storage de renditions',
      'Personalização vs cacheabilidade',
    ],
    tags: ['cdn', 'media', 'async'],
  },
  {
    id: 'ride-sharing',
    name: 'Uber-like Ride Sharing',
    difficulty: 'advanced',
    problemStatement:
      'Projete matching entre passageiros e motoristas com localização quase real-time.',
    businessContext:
      'Marketplace de mobilidade com alta sensibilidade a latência e disponibilidade local.',
    functionalRequirements: [
      'Atualizar localização de motoristas',
      'Request ride e matching',
      'Pricing dinâmico',
      'Tracking da viagem',
    ],
    nonFunctionalRequirements: [
      'Matching em segundos',
      'Geo-queries eficientes',
      'Consistência de assignment (um motorista / uma corrida)',
      'Resiliência a picos urbanos',
    ],
    capacityAssumptions: [
      'Updates de GPS a cada few seconds',
      'Hotspots em cidades densas',
      'Write-heavy em location; read/matching bursts',
    ],
    interviewerQuestions: [
      'How do you index geospatial data?',
      'How do you avoid double-assigning a driver?',
      'What is regional about this design?',
    ],
    progressiveConstraints: [
      'Surge pricing',
      'Viagens intermunicipais',
      'Fraude e safety checks async',
    ],
    expectedConsiderations: [
      'Geo-hash / quadtree indexes',
      'Pub-sub por região/célula',
      'SQL/KV para trip state com locks otimistas',
      'Serviços por city ring',
    ],
    commonMistakes: [
      'Um único global stream de GPS',
      'Matching sem idempotência/lock',
      'Ignorar locality de dados',
    ],
    tradeOffs: [
      'Exact nearest vs approximate candidates',
      'Push location vs pull poll',
      'Central matching vs regional',
    ],
    tags: ['geo', 'matching', 'realtime'],
  },
  {
    id: 'banking-payments',
    name: 'Banking and Payment System',
    difficulty: 'expert',
    problemStatement:
      'Projete um núcleo de pagamentos/ledger com auditoria, idempotência e reconciliação.',
    businessContext:
      'Fintech regulada; erros de dinheiro são inaceitáveis e auditoria é obrigatória.',
    functionalRequirements: [
      'Transferências e pagamentos',
      'Ledger double-entry',
      'Idempotent APIs',
      'Reconciliação com provedores',
    ],
    nonFunctionalRequirements: [
      'Strong consistency / correctness first',
      'Durabilidade e audit trail',
      'Segurança e autorização fina',
      'RPO baixo',
    ],
    capacityAssumptions: [
      'Write path crítico mas QPS menor que social apps',
      'Picos em dias de salário/boletos',
      'Retenção longa de histórico',
    ],
    interviewerQuestions: [
      'How do you model the ledger?',
      'How do you guarantee exactly-once money movement effects?',
      'What happens when a downstream PSP fails mid-flow?',
    ],
    progressiveConstraints: [
      'Multi-currency',
      'Horários de settlement',
      'Fraud scoring async sem perder correctness',
    ],
    expectedConsiderations: [
      'SQL ACID + idempotency keys',
      'Outbox para eventos de ledger',
      'Saga só com compensações seguras',
      'Backups/PITR e Multi-AZ',
    ],
    commonMistakes: [
      'Eventual consistency no saldo',
      'Retry sem idempotência',
      'Misturar ledger com analytics store',
    ],
    tradeOffs: [
      'Latência vs correctness',
      'Synchronously authorize vs async capture',
      'Monolith financeiro vs serviços isolados',
    ],
    tags: ['fintech', 'ledger', 'correctness'],
  },
  {
    id: 'notification-system',
    name: 'Notification System',
    difficulty: 'intermediate',
    problemStatement:
      'Projete um serviço de notificações multi-canal (push, email, SMS, in-app) com preferências e fan-out.',
    businessContext:
      'Produto SaaS precisa avisar usuários sem spam e com alta taxa de entrega.',
    functionalRequirements: [
      'Enviar notificação para usuário/segmento',
      'Preferências e quiet hours',
      'Templates e i18n',
      'Status de entrega por canal',
    ],
    nonFunctionalRequirements: [
      'Alta taxa de ingestão de eventos',
      'Retries com backoff por provedor',
      'Priorização (security vs marketing)',
      'Observabilidade de bounces',
    ],
    capacityAssumptions: [
      'Picos em campanhas e incidentes',
      'Fan-out 1 evento → N dispositivos',
      'Provedores externos com rate limits',
    ],
    interviewerQuestions: [
      'How do you avoid thundering on providers?',
      'How are user preferences enforced?',
      'At-least-once delivery UX?',
    ],
    progressiveConstraints: [
      'Digest bundling',
      'Per-tenant rate budgets',
      'Priority lanes',
    ],
    expectedConsiderations: [
      'Queue por canal/prioridade',
      'Workers com rate limiting',
      'DLQ + replay',
      'Template service separado do fan-out',
    ],
    commonMistakes: [
      'Chamada síncrona a SMS no request path',
      'Um único tópico sem prioridades',
      'Ignorar preferências/unsubscribe',
    ],
    tradeOffs: [
      'Latência vs bundling',
      'Exact preferences vs throughput',
      'Provider diversity vs complexidade',
    ],
    tags: ['fan-out', 'queues', 'providers'],
  },
  {
    id: 'distributed-rate-limiter',
    name: 'Distributed Rate Limiter',
    difficulty: 'advanced',
    problemStatement:
      'Projete um rate limiter distribuído usado por muitos serviços/gateways com limites por chave.',
    businessContext:
      'Plataforma API precisa proteger capacidade compartilhada entre times e tenants.',
    functionalRequirements: [
      'Limitar por API key/user/IP/tenant',
      'Algoritmos configuráveis (token bucket/sliding window)',
      'Resposta consistente em multi-instance',
      'Override/burst policies',
    ],
    nonFunctionalRequirements: [
      'Latência baixa na decisão allow/deny',
      'Alta disponibilidade',
      'Precisão razoável sob partições',
      'Observabilidade de rejects',
    ],
    capacityAssumptions: [
      'Centenas de milhares de decisões/segundo',
      'Hot keys de grandes tenants',
      'Multi-region opcional com budgets locais',
    ],
    interviewerQuestions: [
      'Centralized Redis vs local approximations?',
      'How do you handle Redis failure modes?',
      'Strong global limit vs regional limits?',
    ],
    progressiveConstraints: [
      'Exact global quotas',
      'Hierarchy of limits (user + tenant + global)',
      'Fail-open vs fail-closed policies',
    ],
    expectedConsiderations: [
      'Redis/cluster counters',
      'Token bucket + Lua/atomic ops',
      'Jittered sync / sliding logs',
      'Shadow mode para calibrar',
    ],
    commonMistakes: [
      'Contador em memória local sem coordenação',
      'Fail-open sem discutir risco',
      'Uma chave global única para todos',
    ],
    tradeOffs: [
      'Precisão vs latência',
      'Fail-open vs fail-closed',
      'Global sync vs regional autonomy',
    ],
    tags: ['redis', 'edge', 'algorithms'],
  },
  {
    id: 'social-feed',
    name: 'Social Media Feed',
    difficulty: 'advanced',
    problemStatement:
      'Projete o feed de uma rede social com posts, follows e timeline personalizada.',
    businessContext:
      'App social com celebridades (fan-out enorme) e usuários típicos.',
    functionalRequirements: [
      'Criar post (texto/mídia)',
      'Follow/unfollow',
      'Home timeline e user timeline',
      'Like/comment counters',
    ],
    nonFunctionalRequirements: [
      'Leitura de feed rápida',
      'Freshness razoável',
      'Escrita escalável para celebrities',
      'Busca/hashtags opcional',
    ],
    capacityAssumptions: [
      'Read-heavy',
      'Fan-out on write inviável para mega-influencers',
      'Mídia em object storage/CDN',
    ],
    interviewerQuestions: [
      'Fan-out on write vs fan-out on read?',
      'How do celebrity posts change the design?',
      'How do you rank the feed?',
    ],
    progressiveConstraints: [
      'Ranking ML',
      'Soft deletes e moderation',
      'Multi-region timelines',
    ],
    expectedConsiderations: [
      'Hybrid fan-out',
      'Caches de timeline',
      'Cassandra/KV para feeds',
      'Async counters',
    ],
    commonMistakes: [
      'Fan-out on write puro para todos',
      'SQL único com joins de follows na home request',
      'Contadores síncronos no hot path',
    ],
    tradeOffs: [
      'Storage vs read CPU',
      'Freshness vs precompute',
      'Ranking quality vs latency',
    ],
    tags: ['feed', 'fan-out', 'cache'],
  },
  {
    id: 'rag-platform',
    name: 'AI-Powered RAG Platform',
    difficulty: 'expert',
    problemStatement:
      'Projete uma plataforma RAG: ingestão de documentos, embeddings, retrieval e geração com LLMs.',
    businessContext:
      'Empresa quer assistente interno grounded em docs privados com controle de custo e citação.',
    functionalRequirements: [
      'Ingestão e chunking de documentos',
      'Geração de embeddings e indexação vetorial',
      'Query: retrieve + prompt + LLM answer',
      'Citações e controle de acesso por documento',
    ],
    nonFunctionalRequirements: [
      'Latência de query aceitável',
      'Custo de tokens previsível',
      'Atualização de índice após mudanças',
      'Privacidade/tenant isolation',
    ],
    capacityAssumptions: [
      'Ingest batch diário + updates incrementais',
      'Query QPS moderado mas bursts de times',
      'Reindex quando modelo de embedding muda',
    ],
    interviewerQuestions: [
      'How do you keep the vector index fresh?',
      'Where do ACLs get enforced?',
      'How do you cap LLM cost per tenant?',
    ],
    progressiveConstraints: [
      'Hybrid BM25 + vector',
      'Multi-modal docs',
      'Eval pipeline para grounding quality',
    ],
    expectedConsiderations: [
      'Object storage para raw docs',
      'Embedding service + vector DB',
      'LLM gateway com budgets',
      'Async ingestion workers',
      'Search engine híbrida',
    ],
    commonMistakes: [
      'LLM sem retrieval (alucinação)',
      'Ignorar ACL no retrieve',
      'Reindex full a cada small edit sem plano',
    ],
    tradeOffs: [
      'Chunk size vs recall',
      'Freshness vs custo de embedding',
      'Qualidade vs latência/custo do modelo',
    ],
    tags: ['ai', 'rag', 'vectors'],
  },
]

export function getChallengeById(id: string): Challenge | undefined {
  return challenges.find((challenge) => challenge.id === id)
}

/**
 * Progressive instructor scenario: e-commerce architecture evolution across rounds.
 */
export const ecommerceProgressiveRounds: ProgressiveChallengeSeries = {
  id: 'ecommerce-progressive',
  challengeId: 'ecommerce',
  name: 'E-commerce — evolução progressiva',
  description:
    'Seis rounds manuais para o instrutor revelar: de 1k DAU até falhas de pagamento e async. Objetivo: mostrar como a arquitetura muda com requisitos.',
  rounds: [
    {
      id: 'ecom-r1',
      roundNumber: 1,
      title: 'MVP com 1.000 DAU',
      dauLabel: '1.000 DAU',
      narrative:
        'Loja nasce com catálogo pequeno, checkout simples e time de 3 engenheiros. Foque no caminho feliz.',
      newRequirements: [
        'Catálogo, carrinho e checkout básico',
        'Pagamento via um PSP',
        'Admin simples de pedidos',
      ],
      capacityHints: [
        'RPS baixo; um modular monolith + SQL bastam',
        'Imagens podem ir para object storage desde o início',
      ],
      expectedEvolutions: [
        'Modular monolith',
        'SQL ACID para pedidos/estoque',
        'Object storage + CDN leve para imagens',
      ],
      interviewerPrompts: [
        'Why not microservices at 1k DAU?',
        'What must be strongly consistent already?',
      ],
      commonMistakes: [
        'Kafka + 8 serviços no dia 1',
        'Estoque só em memória',
      ],
    },
    {
      id: 'ecom-r2',
      roundNumber: 2,
      title: 'Crescimento para 1M DAU',
      dauLabel: '1.000.000 DAU',
      narrative:
        'Tráfego de catálogo explode; checkout ainda é fração das requests, mas o primary começa a sofrer em reads.',
      newRequirements: [
        'Busca de produtos com relevância',
        'Páginas de detalhe com alta concorrência',
        'Observabilidade de p99',
      ],
      capacityHints: [
        'Read:write alto no catálogo',
        'Cache hit ratio vira alavanca principal',
      ],
      expectedEvolutions: [
        'Redis cache-aside para product pages',
        'Read replicas',
        'Search engine para full-text',
        'Auto-scaling do app tier',
      ],
      interviewerPrompts: [
        'What do you cache and how do you invalidate?',
        'When do you introduce search vs SQL LIKE?',
      ],
      commonMistakes: [
        'Sharding prematuro',
        'Cache sem invalidação após preço/estoque',
      ],
    },
    {
      id: 'ecom-r3',
      roundNumber: 3,
      title: 'Black Friday',
      dauLabel: 'Pico 10–20×',
      narrative:
        'Campanha nacional: pico brutal em browsings e checkouts. Proteja origem e suavize escritas não críticas.',
      newRequirements: [
        'Sobreviver a spike previsível',
        'Evitar cascata no PSP e no DB',
        'Degradação graceful de recomendações',
      ],
      capacityHints: [
        'Peak multiplier extremo',
        'Filas para jobs de email/estoque eventual de analytics',
      ],
      expectedEvolutions: [
        'CDN agressivo',
        'Rate limiting e admission control',
        'Queues + workers',
        'Circuit breaker para dependências',
      ],
      interviewerPrompts: [
        'What do you shed first under overload?',
        'How do queues help the checkout path?',
      ],
      commonMistakes: [
        'Só “colocar mais pods” sem proteger DB/PSP',
        'Retries sem jitter amplificando a crise',
      ],
    },
    {
      id: 'ecom-r4',
      roundNumber: 4,
      title: 'Expansão global',
      dauLabel: 'Multi-região',
      narrative:
        'Clientes na Europa e Ásia; latência e regulamentação entram no jogo. Pense geo e falha regional.',
      newRequirements: [
        'Latência local de catálogo',
        'Failover regional',
        'Residency de dados em discussão',
      ],
      capacityHints: [
        'CDN + multi-AZ mínimo por região',
        'Active-passive costuma ser o primeiro passo',
      ],
      expectedEvolutions: [
        'Multi-region traffic routing',
        'Replicação de catálogo',
        'Checkout sticky/primary region consciente',
      ],
      interviewerPrompts: [
        'Active-active checkout: worth it?',
        'What data is hard to multi-master?',
      ],
      commonMistakes: [
        'Active-active de estoque sem conflicts plan',
        'Esquecer Multi-AZ antes de Multi-region',
      ],
    },
    {
      id: 'ecom-r5',
      roundNumber: 5,
      title: 'Sem oversell nem cobrança duplicada',
      dauLabel: 'Correctness',
      narrative:
        'Incidentes: dois checkouts vendem a última unidade; retries do client cobram duas vezes. Corrija o coração transacional.',
      newRequirements: [
        'Não overselling sob concorrência',
        'Idempotência de pagamento e criação de pedido',
        'Auditoria das decisões de estoque',
      ],
      capacityHints: [
        'Hot rows de SKU popular',
        'Idempotency keys no API gateway/app',
      ],
      expectedEvolutions: [
        'Reserva de estoque com TX/locks otimistas',
        'Idempotency store',
        'Transactional outbox para eventos de pedido',
      ],
      interviewerPrompts: [
        'Where do you put the idempotency key?',
        'Optimistic vs pessimistic locking for stock?',
      ],
      commonMistakes: [
        'Checagem de estoque sem TX',
        'Retry do PSP sem chave de idempotência',
      ],
    },
    {
      id: 'ecom-r6',
      roundNumber: 6,
      title: 'Falhas do PSP e processamento assíncrono',
      dauLabel: 'Resilience',
      narrative:
        'O provedor de pagamento oscila. O negócio ainda precisa confirmar pedidos, reconciliar e notificar sem corromper o ledger.',
      newRequirements: [
        'Timeouts/circuit breaker no PSP',
        'Estados de pedido (pending/paid/failed)',
        'Reconciliação e webhooks idempotentes',
        'Notificações async',
      ],
      capacityHints: [
        'Webhooks com retries → precisa dedup',
        'Fila de reconciliação e DLQ',
      ],
      expectedEvolutions: [
        'Saga/orquestração de checkout',
        'Dead letter queue',
        'Retry with backoff + jitter',
        'Workers de reconciliação',
      ],
      interviewerPrompts: [
        'How do you model pending payment states?',
        'What compensations are safe if capture fails?',
      ],
      commonMistakes: [
        'Marcar pago antes da confirmação definitiva',
        'Webhook handler não idempotente',
      ],
    },
  ],
}

export const challengesById = Object.fromEntries(challenges.map((c) => [c.id, c]))
