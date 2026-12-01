import type { DecisionMatrixRow } from '../types/architecture';

/**
 * Architecture decision matrix — searchable educational rows.
 * Avoids simplistic 'always do X' advice.
 */

export const decisionMatrix: DecisionMatrixRow[] = [
  {
    id: "high-request-volume",
    problem: "Alto volume de requests",
    solution: "Load Balancer e Horizontal Scaling",
    whyItHelps: "Distribuir carga entre várias instâncias saudáveis aumenta throughput e disponibilidade sem exigir que um único processo suporte todo o pico.",
    preconditions: [
    "Serviço majoritariamente stateless ou com estado externalizado.",
    "Health checks confiáveis.",
    "Capacidade do data plane (DB/cache) acompanhando o scale-out.",
  ],
    whenNotToUse: [
    "Bottleneck está no banco writer ou em lock global — mais app servers pioram a contenção.",
    "Workloads fortemente stateful sem sticky/session store.",
    "Antes de medir: scale cego gera custo sem ganho.",
  ],
    tradeOffs: [
    "Mais nós elevam conexões ao DB e complexidade operacional.",
    "LB vira dependência crítica (precisa ser HA).",
    "Não resolve latência de I/O síncrono caro por request.",
  ],
    failureModes: [
    "Health checks mal calibrados removem targets saudáveis ou mantêm doentes.",
    "Connection storms no DB após scale-out rápido.",
    "Assimetria de AZ deixa uma zona saturada.",
  ],
    alternatives: [
    "Vertical scaling de curto prazo",
    "Filas para load leveling",
    "Caching para reduzir trabalho por request",
    "CDN para estáticos",
  ],
    technologies: [
    "ALB/NLB",
    "Nginx/Envoy",
    "Kubernetes HPA",
    "ASG",
  ],
  },
  {
    id: "repeated-cacheable-reads",
    problem: "Leituras repetidas e cacheáveis",
    solution: "Distributed Cache",
    whyItHelps: "Servir dados quentes da memória reduz latência e alivia o banco quando o mesmo objeto é lido muitas vezes com tolerância a staleness controlada.",
    preconditions: [
    "Access pattern read-heavy identificado.",
    "TTL/invalidação definidos.",
    "Chaves estáveis e baixa chance de hot-key não mitigada.",
  ],
    whenNotToUse: [
    "Dados que mudam a cada request sem benefício de hit.",
    "Requisito de strong consistency imediata em todos os reads.",
    "Sem budget de memória/ops para Redis/Memcached.",
  ],
    tradeOffs: [
    "Stale reads vs hit ratio.",
    "Complexidade de invalidação vs TTL simples.",
    "Custo de cluster vs economia no DB.",
  ],
    failureModes: [
    "Cache stampede após expire em massa.",
    "Serving de dados obsoletos após bug de invalidação.",
    "Eviction agressiva derruba hit ratio.",
  ],
    alternatives: [
    "Read replicas",
    "CDN para conteúdo HTTP cacheável",
    "Materialized views",
    "Cache local com sticky",
  ],
    technologies: [
    "Redis",
    "Memcached",
    "ElastiCache",
    "CDN edge cache",
  ],
  },
  {
    id: "database-read-saturation",
    problem: "Saturação de leitura no database",
    solution: "Read Replicas",
    whyItHelps: "Réplicas absorvem SELECT/reporting e liberam o primary para escritas e leituras críticas, quando o lag é aceitável.",
    preconditions: [
    "Write path ainda cabe no primary.",
    "Aplicação tolera lag ou usa sticky/read-your-writes.",
    "Replicas monitoradas (lag, lag spikes).",
  ],
    whenNotToUse: [
    "Gargalo é write/locks no primary.",
    "Toda leitura exige dados fresquíssimos sem sessão affinity.",
    "Custo de N réplicas sem ganho mensurado.",
  ],
    tradeOffs: [
    "Lag vs freshness.",
    "Custo de storage/compute.",
    "Failover/promoção adiciona runbooks.",
  ],
    failureModes: [
    "Replica lag causa inconsistências visíveis.",
    "Replica sobrecarregada por queries pesadas sem isolamento.",
    "Failover acidental para réplica atrasada.",
  ],
    alternatives: [
    "Distributed cache",
    "CQRS/read models",
    "Índices e query tuning",
    "Partitioning",
  ],
    technologies: [
    "PostgreSQL replicas",
    "Aurora readers",
    "MySQL replicas",
    "Cloud SQL",
  ],
  },
  {
    id: "database-write-saturation",
    problem: "Saturação de escrita no database",
    solution: "Write Optimization e Partitioning",
    whyItHelps: "Antes de sharding extremo: reduzir escritas (batching, async), eliminar hot rows, particionar tabelas grandes e otimizar índices/locks.",
    preconditions: [
    "Métricas mostram write IOPS/CPU/lock waits altos.",
    "Padrões de escrita compreendidos (hot keys, indexes extras).",
    "Particionamento alinhado a predicados e retenção.",
  ],
    whenNotToUse: [
    "Problema é só read-heavy.",
    "Schema não permite particionar sem quebrar uniques/FK críticas.",
    "Otimizar cegamente sem profiling.",
  ],
    tradeOffs: [
    "Async writes melhoram latência mas mudam consistência percebida.",
    "Menos índices aceleram write e pioram alguns reads.",
    "Partições demais aumentam planejamento de queries.",
  ],
    failureModes: [
    "Hot partition/row continua saturando um segmento.",
    "Batch mal feito cria picos maiores.",
    "Locks longos em migrations.",
  ],
    alternatives: [
    "Sharding",
    "Filas + workers para serializar writes",
    "CQRS",
    "NewSQL",
  ],
    technologies: [
    "PostgreSQL partitioning",
    "Aurora",
    "DynamoDB write capacity",
    "Kafka buffer",
  ],
  },
  {
    id: "large-datasets",
    problem: "Datasets muito grandes",
    solution: "Partitioning ou Sharding",
    whyItHelps: "Dividir dados por range/hash reduz tamanho operacional por unidade e permite scale de storage/throughput quando um nó não cabe mais o volume.",
    preconditions: [
    "Crescimento projetado supera capacidade vertical razoável.",
    "Access patterns permitem shard/partition key estável.",
    "Equipe preparada para ops de resharding/retenção.",
  ],
    whenNotToUse: [
    "Dataset ainda cabe com archival + índices.",
    "Queries cross-shard dominam o workload.",
    "Sem key natural — risco de hotspots.",
  ],
    tradeOffs: [
    "Complexidade vs headroom.",
    "Cross-partition queries vs localidade.",
    "Resharding futuro vs key 'boa o suficiente'.",
  ],
    failureModes: [
    "Hot shard por key enviesada.",
    "Joins cross-shard caros.",
    "Backup/restore por pedaço inconsistente.",
  ],
    alternatives: [
    "Cold storage / tiering",
    "Vertical scale",
    "Data lake para históricos",
    "TTL e purge",
  ],
    technologies: [
    "Postgres partitions",
    "Vitess",
    "Cassandra",
    "DynamoDB",
    "Citus",
  ],
  },
  {
    id: "global-static-content",
    problem: "Conteúdo estático global",
    solution: "CDN",
    whyItHelps: "Edge locations servem assets perto do usuário, cortando latência e egress da origem em escala mundial.",
    preconditions: [
    "Conteúdo cacheável (imutável versionado ou TTL claro).",
    "Origem preparada para miss e invalidação.",
    "HTTPS e headers de cache corretos.",
  ],
    whenNotToUse: [
    "Conteúdo 100% personalizado por request sem fragment cache.",
    "Restrições legais impedem edge em certas regiões sem controle.",
  ],
    tradeOffs: [
    "Invalidação vs versionamento de assets.",
    "Custo de edge requests/egress.",
    "Cache hit vs personalização.",
  ],
    failureModes: [
    "Cache poison / headers incorretos servem respostas privadas.",
    "Stampede na origem em purge global.",
    "TTL longo atrasa hotfixes de JS.",
  ],
    alternatives: [
    "Multi-region object storage",
    "Origin shield",
    "Self-hosted cache PoPs",
  ],
    technologies: [
    "CloudFront",
    "Fastly",
    "Cloudflare",
    "Azure Front Door",
  ],
  },
  {
    id: "long-running-processing",
    problem: "Processamento demorado",
    solution: "Queue e Workers",
    whyItHelps: "Tirar trabalho lento do request path preserva latência da API e permite retries isolados com backpressure natural da fila.",
    preconditions: [
    "UX aceita processamento assíncrono (status/job id).",
    "Workers idempotentes.",
    "DLQ e observabilidade de lag.",
  ],
    whenNotToUse: [
    "Usuário precisa do resultado síncrono sem alternativa de UX.",
    "Trabalho trivial de milissegundos — overhead não vale.",
  ],
    tradeOffs: [
    "Complexidade de status e notificações.",
    "At-least-once vs simplicidade.",
    "Ordenação vs paralelismo.",
  ],
    failureModes: [
    "Fila cresce sem consumidores suficientes.",
    "Poison message sem DLQ.",
    "Workers saturam DB ao paralelizar demais.",
  ],
    alternatives: [
    "Serverless async",
    "Workflow engines",
    "Batch noturno",
  ],
    technologies: [
    "SQS",
    "RabbitMQ",
    "Sidekiq",
    "Celery",
    "Cloud Tasks",
  ],
  },
  {
    id: "domain-event-propagation",
    problem: "Propagação de eventos de domínio",
    solution: "Event-Driven Architecture",
    whyItHelps: "Publicar fatos de negócio desacopla bounded contexts e permite múltiplos consumidores evoluírem independentemente.",
    preconditions: [
    "Contratos de evento versionados.",
    "Outbox/CDC para publicação confiável.",
    "Consumers idempotentes.",
  ],
    whenNotToUse: [
    "Fluxo simples linear em um único módulo — eventos só adicionam ruído.",
    "Necessidade de forte consistência imediata entre todos os lados.",
  ],
    tradeOffs: [
    "Consistência eventual vs acoplamento síncrono.",
    "Discoverability de schemas.",
    "Fan-out e custo.",
  ],
    failureModes: [
    "Eventos perdidos por dual-write.",
    "Poison events quebram consumers.",
    "Versionamento quebrado (poison schema).",
  ],
    alternatives: [
    "Callbacks síncronos",
    "Shared database (anti-pattern em escala)",
    "Batch ETL",
  ],
    technologies: [
    "Kafka",
    "SNS/SQS",
    "NATS",
    "Pub/Sub",
    "Outbox",
  ],
  },
  {
    id: "realtime-bidirectional",
    problem: "Comunicação bidirecional em tempo real",
    solution: "WebSockets",
    whyItHelps: "Canal persistente full-duplex reduz overhead de polling e permite chat/presença/colaboração com baixa latência.",
    preconditions: [
    "Clientes e proxies suportam upgrade WebSocket.",
    "Estratégia de scale (sticky ou pub/sub bridge).",
    "Heartbeats e auth na conexão.",
  ],
    whenNotToUse: [
    "Só server→client ocasional (SSE pode bastar).",
    "CRUD puro sem real-time.",
  ],
    tradeOffs: [
    "Estado de conexão vs stateless HTTP.",
    "Complexidade de fan-out horizontal.",
    "Fallbacks em redes restritivas.",
  ],
    failureModes: [
    "Node único de conexões é SPOF.",
    "Fan-out storm derruba broker.",
    "Reconnect storms após blip.",
  ],
    alternatives: [
    "SSE",
    "Long polling",
    "MQTT",
    "WebRTC data channels",
  ],
    technologies: [
    "Socket.IO",
    "AWS API GW WebSocket",
    "Azure Web PubSub",
    "Redis pub/sub",
  ],
  },
  {
    id: "realtime-server-notifications",
    problem: "Notificações server→client em tempo real",
    solution: "SSE",
    whyItHelps: "Stream HTTP unidirecional é mais simples que WebSockets quando o cliente apenas consome eventos.",
    preconditions: [
    "Browser/EventSource adequado.",
    "Eventos textuais/frequência moderada.",
    "Auth e reconnection tratados.",
  ],
    whenNotToUse: [
    "Cliente precisa enviar muitos eventos no mesmo canal.",
    "Binary streaming pesado.",
    "Ambientes sem suporte estável a streams longos.",
  ],
    tradeOffs: [
    "Simplicidade vs capacidade bidirecional.",
    "Limites de conexões HTTP/1.1.",
    "Proxy buffering pode atrasar eventos.",
  ],
    failureModes: [
    "Buffers em proxy escondem latência.",
    "Reconnect sem Last-Event-ID perde mensagens.",
    "Fan-out sem broker não escala.",
  ],
    alternatives: [
    "WebSockets",
    "Push mobile",
    "Short polling",
  ],
    technologies: [
    "EventSource",
    "Nginx streaming",
    "Cloud Run streaming",
  ],
  },
  {
    id: "transactional-invariants",
    problem: "Invariantes transacionais de negócio",
    solution: "Relational Database e ACID",
    whyItHelps: "Constraints e transações locais protegem regras como saldo, estoque e unicidade com isolation levels adequados.",
    preconditions: [
    "Invariantes cabem em um aggregate/DB.",
    "Schema e constraints modelam a regra.",
    "Carga de write cabe no primary ou plano de scale existe.",
  ],
    whenNotToUse: [
    "Distribuir a mesma invariante em vários serviços sem saga/compensação clara.",
    "Usar NoSQL 'porque é moderno' sem necessidade.",
  ],
    tradeOffs: [
    "Forte consistência vs scale-out de escrita.",
    "Locks vs throughput.",
    "Migrations cuidadosas vs velocidade.",
  ],
    failureModes: [
    "Deadlocks sob contenção.",
    "Long transactions seguram locks.",
    "Lost updates com isolation fraco.",
  ],
    alternatives: [
    "Saga entre serviços",
    "Optimistic locking",
    "Stored procedures (caso a caso)",
  ],
    technologies: [
    "PostgreSQL",
    "MySQL",
    "SQL Server",
    "Aurora",
    "Spanner (quando couber)",
  ],
  },
  {
    id: "flexible-document-access",
    problem: "Access patterns orientados a documentos",
    solution: "Document Database",
    whyItHelps: "Aggregates JSON com schema flexível evitam joins rígidos quando o documento é lido/escrito junto na maior parte do tempo.",
    preconditions: [
    "Access patterns conhecidos e document-shaped.",
    "Poucas necessidades de joins ad hoc.",
    "Equipe ciente de denormalização.",
  ],
    whenNotToUse: [
    "Relatórios relacionais complexos no mesmo store.",
    "Transações multi-documento como regra sem suporte adequado.",
  ],
    tradeOffs: [
    "Flexibilidade vs integridade referencial.",
    "Duplicação vs localidade.",
    "Tamanho de documento vs granularidade.",
  ],
    failureModes: [
    "Documentos gigantes.",
    "Inconsistência entre cópias denormalizadas.",
    "Índices demais degradam writes.",
  ],
    alternatives: [
    "PostgreSQL JSONB",
    "Key-value",
    "Wide-column",
  ],
    technologies: [
    "MongoDB",
    "Firestore",
    "DocumentDB",
    "Cosmos DB",
  ],
  },
  {
    id: "full-text-search",
    problem: "Busca full-text",
    solution: "Search Engine",
    whyItHelps: "Índice invertido oferece relevância, typo-tolerance e facets que LIKE/SQL não sustentam em escala.",
    preconditions: [
    "Requisitos de relevance/facets claros.",
    "Pipeline de sincronização (outbox/CDC).",
    "Search não é source of truth.",
  ],
    whenNotToUse: [
    "Filtro por ID/exato simples no OLTP basta.",
    "Sem capacidade de operar/reindexar o cluster.",
  ],
    tradeOffs: [
    "Freshness eventual vs custo de sync.",
    "Relevância vs complexidade de ranking.",
    "Storage do índice vs OLTP.",
  ],
    failureModes: [
    "Índice desatualizado após falha de sync.",
    "Mapping explosion.",
    "Reindex full bloqueia evolução.",
  ],
    alternatives: [
    "Postgres FTS",
    "Vector search híbrido",
    "Warehouse search offline",
  ],
    technologies: [
    "Elasticsearch",
    "OpenSearch",
    "Meilisearch",
    "Typesense",
    "Algolia",
  ],
  },
  {
    id: "large-binary-files",
    problem: "Arquivos binários grandes",
    solution: "Object Storage",
    whyItHelps: "Blobs em object storage são mais baratos, duráveis e escaláveis do que em DB ou disco de app server.",
    preconditions: [
    "Arquivos endereçáveis por chave.",
    "Metadados indexados à parte se necessário.",
    "CDN/signed URLs para entrega.",
  ],
    whenNotToUse: [
    "Metadados transacionais pequenos que precisam de joins ACID no mesmo row store.",
    "Semântica POSIX forte.",
  ],
    tradeOffs: [
    "Durabilidade/custo vs latência de first byte.",
    "Egress costs.",
    "Consistência de overwrite/listagem.",
  ],
    failureModes: [
    "Buckets públicos mal configurados.",
    "Uploads multipart incompletos.",
    "Hot prefixes em listagens.",
  ],
    alternatives: [
    "Block volumes",
    "Filestore/NFS",
    "DB bytea (anti-pattern)",
  ],
    technologies: [
    "S3",
    "GCS",
    "Azure Blob",
    "MinIO",
  ],
  },
  {
    id: "unpredictable-traffic",
    problem: "Tráfego imprevisível",
    solution: "Auto Scaling e Queues",
    whyItHelps: "Elasticidade reativa/programada + filas absorvem picos sem provisionar eternamente para o pior caso.",
    preconditions: [
    "Métricas de scaling confiáveis.",
    "App stateless o bastante.",
    "Data plane preparado ou protegido por fila/cache.",
  ],
    whenNotToUse: [
    "Gargalo não elástico (license DB única, hard rate limit externo).",
    "Scale sem warm-up em picos de segundos.",
  ],
    tradeOffs: [
    "Custo de idle vs risco de lag.",
    "Scale reativo chega tarde vs scheduled.",
    "Filas aumentam latência percebida.",
  ],
    failureModes: [
    "Thrashing do autoscaler.",
    "DB connection storms.",
    "Fila sem DLQ enche em silêncio.",
  ],
    alternatives: [
    "Overprovision fixo",
    "Admission control/load shedding",
    "CDN para estáticos",
  ],
    technologies: [
    "HPA",
    "ASG",
    "SQS",
    "Cloud Tasks",
    "KEDA",
  ],
  },
  {
    id: "external-service-failures",
    problem: "Falhas de serviços externos",
    solution: "Circuit Breaker e Bounded Retries",
    whyItHelps: "Evita cascata: retenta com jitter o transitório e abre o circuito quando a dependência está de fato degradada, com fallback explícito.",
    preconditions: [
    "Timeouts definidos.",
    "Classificação de erros retryable.",
    "Fallbacks de negócio aceitos (cache, default, fila).",
  ],
    whenNotToUse: [
    "Operações locais sem I/O.",
    "Retries em operações não idempotentes sem chave.",
    "Sem telemetria dos breakers.",
  ],
    tradeOffs: [
    "Disponibilidade percebida vs dados stale de fallback.",
    "Fail fast vs perseverança.",
    "Estado local vs coordenado do breaker.",
  ],
    failureModes: [
    "Retry storm.",
    "Circuito aberto permanente por threshold ruim.",
    "Fallback incorreto causa inconsistência financeira.",
  ],
    alternatives: [
    "Bulkheads",
    "Hedged requests",
    "Graceful degradation UX",
  ],
    technologies: [
    "Resilience4j",
    "Envoy outlier detection",
    "Istio",
    "API Gateway policies",
  ],
  },
  {
    id: "duplicate-message-delivery",
    problem: "Entrega duplicada de mensagens",
    solution: "Idempotency",
    whyItHelps: "At-least-once é o padrão real; chaves de idempotência e unique constraints tornam o efeito de negócio seguro sob retry.",
    preconditions: [
    "Identificador estável da operação (Idempotency-Key / event id).",
    "Store de dedupe com TTL adequado.",
    "Handlers escritos como upserts.",
  ],
    whenNotToUse: [
    "Efeitos colaterais não deduplicáveis sem redesign.",
    "Assumir exactly-once do broker sem verificar.",
  ],
    tradeOffs: [
    "Storage/TTL de chaves vs risco de replay tardio.",
    "Granularidade da chave (request vs negócio).",
    "Complexidade vs perda financeira.",
  ],
    failureModes: [
    "Race na primeira request duplicada.",
    "TTL curto reprocessa pagamento antigo.",
    "Chave fraca colide operações diferentes.",
  ],
    alternatives: [
    "Dedup na fila",
    "Outbox + unique",
    "Transactional inbox",
  ],
    technologies: [
    "Idempotency-Key HTTP",
    "Redis SETNX",
    "Unique index SQL",
    "Inbox table",
  ],
  },
  {
    id: "distributed-business-transactions",
    problem: "Transações de negócio distribuídas",
    solution: "Saga Pattern",
    whyItHelps: "Coordena passos locais com compensações quando ACID global entre serviços é inviável, tornando estados intermediários explícitos.",
    preconditions: [
    "Cada passo é localmente transacional e compensável ou mitigável.",
    "Orquestração/coreografia observável.",
    "Timeouts e estados terminais definidos.",
  ],
    whenNotToUse: [
    "Tudo cabe em um único DB/módulo.",
    "Compensação impossível (efeito físico irreversível) sem processo manual.",
  ],
    tradeOffs: [
    "Consistência eventual visível vs autonomia dos serviços.",
    "Orquestrador central vs coreografia acoplada por eventos.",
    "Complexidade vs correctness.",
  ],
    failureModes: [
    "Compensação falha pela metade.",
    "Saga trava em estado intermediário.",
    "Falta de idempotência nos passos.",
  ],
    alternatives: [
    "Modular monolith + ACID",
    "2PC (raro)",
    "Processo manual + filas",
  ],
    technologies: [
    "Step Functions",
    "Temporal",
    "Camunda",
    "Custom orchestrator",
  ],
  },
  {
    id: "reliable-event-publication",
    problem: "Publicação confiável de eventos",
    solution: "Transactional Outbox",
    whyItHelps: "Gravar estado e outbox na mesma transação elimina dual-write entre DB e broker, base para event-driven correto.",
    preconditions: [
    "Datastore com transações.",
    "Publisher/CDC para drenar outbox.",
    "Consumers idempotentes.",
  ],
    whenNotToUse: [
    "Sistema sem eventos de domínio.",
    "Broker transacional único já garante atomicidade (cenário raro).",
  ],
    tradeOffs: [
    "Polling vs CDC latency.",
    "Crescimento da tabela outbox.",
    "Ordenação por aggregate vs throughput.",
  ],
    failureModes: [
    "Publisher parado enche outbox.",
    "Evento publicado duas vezes sem idempotência no consumer.",
    "Purge agressivo apaga não publicados.",
  ],
    alternatives: [
    "CDC no WAL",
    "Dual-write arriscado",
    "Síncrono sem eventos",
  ],
    technologies: [
    "Outbox table",
    "Debezium",
    "Transactional messaging libs",
  ],
  },
  {
    id: "excessive-client-requests",
    problem: "Requests excessivos de clientes",
    solution: "Rate Limiting",
    whyItHelps: "Limita abuso e bugs de retry, protege custo/CPU e garante fairness entre tenants/API keys.",
    preconditions: [
    "Identidade de cliente/tenant/IP utilizável.",
    "Limites alinhados a planos e capacidade real.",
    "Respostas 429 com retry-after claras.",
  ],
    whenNotToUse: [
    "Tráfego interno já moldado por fila/backpressure.",
    "Rate limit só por IP atrás de NAT gigante sem outra chave.",
  ],
    tradeOffs: [
    "Proteção vs UX de clientes legítimos.",
    "Edge vs service-level limits.",
    "Precisão vs custo do contador distribuído.",
  ],
    failureModes: [
    "Falsos positivos em NAT.",
    "Bypass por distribuir IPs.",
    "Contadores inconsistentes entre nós.",
  ],
    alternatives: [
    "API quotas",
    "WAF bot control",
    "Admission control",
    "Queue",
  ],
    technologies: [
    "Token bucket",
    "Redis",
    "Envoy rate limit",
    "API Gateway plans",
  ],
  },
  {
    id: "data-loss-prevention",
    problem: "Prevenção de perda de dados",
    solution: "Backups e Replication",
    whyItHelps: "Replicação cobre falha de hardware; backups/PITR cobrem deletes lógicos e corrupção — juntos definem RPO realista.",
    preconditions: [
    "RPO/RTO definidos com negócio.",
    "Backups automatizados e restores testados.",
    "Replicação monitorada.",
  ],
    whenNotToUse: [
    "Dados efêmeros regeneráveis.",
    "Backup sem teste (teatro de DR).",
  ],
    tradeOffs: [
    "RPO baixo vs custo.",
    "Retenção vs compliance.",
    "Restore time vs frequência de drill.",
  ],
    failureModes: [
    "Backup nunca restaurável.",
    "Réplica promove corrupção lógica.",
    "Região única ainda sofre desastre regional.",
  ],
    alternatives: [
    "Multi-region",
    "Event replay",
    "Immutable storage / WORM",
  ],
    technologies: [
    "RDS snapshots",
    "WAL PITR",
    "AWS Backup",
    "Geo-replication",
  ],
  },
  {
    id: "distributed-debugging",
    problem: "Debug distribuído",
    solution: "Distributed Tracing",
    whyItHelps: "Traces correlacionam hops síncronos e async para achar latência e erros que logs isolados não revelam.",
    preconditions: [
    "Instrumentação OpenTelemetry consistente.",
    "Propagação de context em HTTP e mensagens.",
    "Sampling e retenção planejados.",
  ],
    whenNotToUse: [
    "Monólito pequeno com logs suficientes (ROI menor).",
    "Sem sampling — custo explode.",
  ],
    tradeOffs: [
    "Cobertura vs custo de spans.",
    "Verbosity vs overhead.",
    "Sampling vs debug de outliers raros.",
  ],
    failureModes: [
    "Falta de context break o trace.",
    "Cardinalidade alta em atributos.",
    "Clock skew confunde timelines.",
  ],
    alternatives: [
    "Log correlation ids",
    "Service maps",
    "Continuous profiling",
  ],
    technologies: [
    "Jaeger",
    "Zipkin",
    "X-Ray",
    "Tempo",
    "Honeycomb",
  ],
  },
  {
    id: "az-failures",
    problem: "Falhas de Availability Zone",
    solution: "Multi-AZ",
    whyItHelps: "Distribuir compute e data plane em várias AZs tolera perda de um datacenter sem sair da região.",
    preconditions: [
    "LB e autoscale multi-AZ.",
    "DB com standby cross-AZ.",
    "Testes de perda de AZ.",
  ],
    whenNotToUse: [
    "Dev efêmero sem SLO.",
    "Como substituto de DR regional.",
  ],
    tradeOffs: [
    "Custo cross-AZ data transfer.",
    "Latência intra-região vs single AZ.",
    "Complexidade de affinity.",
  ],
    failureModes: [
    "Todos os targets em uma AZ por misconfig.",
    "Failover de DB com dump de conexões.",
    "Storage zonal único.",
  ],
    alternatives: [
    "Multi-Region",
    "Cold standby",
    "Single-AZ + backups",
  ],
    technologies: [
    "ASG multi-AZ",
    "RDS Multi-AZ",
    "Regional managed services",
  ],
  },
  {
    id: "regional-disaster-recovery",
    problem: "Disaster recovery regional",
    solution: "Multi-Region Strategy",
    whyItHelps: "Presença em outra região permite continuar após outage regional, com replicação e runbooks de failover/failback.",
    preconditions: [
    "RTO/RPO regionais justificados.",
    "Estratégia active-passive ou active-active clara.",
    "DNS/traffic management ensaiado.",
  ],
    whenNotToUse: [
    "Produto single-region com risco aceito e documentado.",
    "Sem orçamento/ops para drills.",
  ],
    tradeOffs: [
    "Custo de idle vs RTO.",
    "Consistência active-active vs simplicidade passive.",
    "Latência de write cross-region.",
  ],
    failureModes: [
    "Failover DNS com TTL alto atrasa corte.",
    "Split-brain em writes dual-active.",
    "Dados não replicados esquecidos (S3, secrets).",
  ],
    alternatives: [
    "Pilot light",
    "Warm standby",
    "Backup restore cross-region",
  ],
    technologies: [
    "Route 53 failover",
    "Aurora Global",
    "Cosmos multi-region",
    "GCS multi-region",
  ],
  },
];

export const decisionMatrixById: Record<string, DecisionMatrixRow> =
  Object.fromEntries(decisionMatrix.map((row) => [row.id, row]));
