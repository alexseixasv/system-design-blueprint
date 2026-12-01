import type { PredefinedArchitecture } from '../types/architecture';

/** Sample React Flow architectures for the builder. */

export const predefinedArchitectures: PredefinedArchitecture[] = [
  {
    id: "arch-url-shortener",
    name: "URL Shortener (MVP → Scale)",
    description: "Clientes → DNS/CDN → LB → API → app stateless → Redis cache + KV/SQL mapping; object storage não necessário no core path.",
    nodes: [
    {
      id: "n-web",
      type: 'architectureNode',
      position: { x: 80, y: 120 },
      data: {
        componentId: "web-client",
        label: "Web / Mobile Clients",
        category: "clients",
      },
    },
    {
      id: "n-dns",
      type: 'architectureNode',
      position: { x: 300, y: 40 },
      data: {
        componentId: "dns",
        label: "DNS",
        category: "networking",
      },
    },
    {
      id: "n-cdn",
      type: 'architectureNode',
      position: { x: 300, y: 160 },
      data: {
        componentId: "cdn",
        label: "CDN (optional)",
        category: "networking",
      },
    },
    {
      id: "n-lb",
      type: 'architectureNode',
      position: { x: 520, y: 120 },
      data: {
        componentId: "load-balancer",
        label: "Load Balancer",
        category: "networking",
      },
    },
    {
      id: "n-api",
      type: 'architectureNode',
      position: { x: 740, y: 120 },
      data: {
        componentId: "api-gateway",
        label: "API Gateway",
        category: "apis",
      },
    },
    {
      id: "n-app",
      type: 'architectureNode',
      position: { x: 960, y: 120 },
      data: {
        componentId: "modular-monolith",
        label: "URL Service",
        category: "compute",
      },
    },
    {
      id: "n-redis",
      type: 'architectureNode',
      position: { x: 960, y: 300 },
      data: {
        componentId: "redis",
        label: "Redis Cache",
        category: "caching",
      },
    },
    {
      id: "n-db",
      type: 'architectureNode',
      position: { x: 1180, y: 120 },
      data: {
        componentId: "key-value-database",
        label: "Mapping Store",
        category: "databases",
      },
    },
    {
      id: "n-rl",
      type: 'architectureNode',
      position: { x: 740, y: 300 },
      data: {
        componentId: "rate-limiter",
        label: "Rate Limiter",
        category: "security",
      },
    },
    ],
    edges: [
    {
      id: "e1",
      source: "n-web",
      target: "n-dns",
      label: "Lookup",
    },
    {
      id: "e2",
      source: "n-dns",
      target: "n-lb",
      label: "A/AAAA",
    },
    {
      id: "e3",
      source: "n-web",
      target: "n-cdn",
      label: "HTTPS assets",
    },
    {
      id: "e4",
      source: "n-lb",
      target: "n-api",
      label: "HTTPS",
    },
    {
      id: "e5",
      source: "n-api",
      target: "n-rl",
      label: "Quota check",
    },
    {
      id: "e6",
      source: "n-api",
      target: "n-app",
      label: "REST",
    },
    {
      id: "e7",
      source: "n-app",
      target: "n-redis",
      label: "Cache Lookup",
      animated: true,
    },
    {
      id: "e8",
      source: "n-app",
      target: "n-db",
      label: "Get/Put mapping",
    },
    ],
  },
  {
    id: "arch-ecommerce-starter",
    name: "E-commerce Starter (Modular Monolith)",
    description: "Arquitetura inicial para ~1k–100k DAU: edge, API, modular monolith, PostgreSQL, Redis, fila para emails e object storage para imagens.",
    nodes: [
    {
      id: "ec-client",
      type: 'architectureNode',
      position: { x: 60, y: 140 },
      data: {
        componentId: "web-client",
        label: "Storefront",
        category: "clients",
      },
    },
    {
      id: "ec-cdn",
      type: 'architectureNode',
      position: { x: 260, y: 40 },
      data: {
        componentId: "cdn",
        label: "CDN",
        category: "networking",
      },
    },
    {
      id: "ec-waf",
      type: 'architectureNode',
      position: { x: 260, y: 180 },
      data: {
        componentId: "waf",
        label: "WAF",
        category: "security",
      },
    },
    {
      id: "ec-lb",
      type: 'architectureNode',
      position: { x: 460, y: 140 },
      data: {
        componentId: "load-balancer",
        label: "Load Balancer",
        category: "networking",
      },
    },
    {
      id: "ec-gw",
      type: 'architectureNode',
      position: { x: 660, y: 140 },
      data: {
        componentId: "api-gateway",
        label: "API Gateway",
        category: "apis",
      },
    },
    {
      id: "ec-auth",
      type: 'architectureNode',
      position: { x: 660, y: 320 },
      data: {
        componentId: "authentication",
        label: "Auth",
        category: "security",
      },
    },
    {
      id: "ec-app",
      type: 'architectureNode',
      position: { x: 900, y: 140 },
      data: {
        componentId: "modular-monolith",
        label: "Shop Monolith",
        category: "compute",
      },
    },
    {
      id: "ec-redis",
      type: 'architectureNode',
      position: { x: 900, y: 320 },
      data: {
        componentId: "redis",
        label: "Redis",
        category: "caching",
      },
    },
    {
      id: "ec-sql",
      type: 'architectureNode',
      position: { x: 1140, y: 80 },
      data: {
        componentId: "sql-database",
        label: "PostgreSQL",
        category: "databases",
      },
    },
    {
      id: "ec-search",
      type: 'architectureNode',
      position: { x: 1140, y: 240 },
      data: {
        componentId: "search-engine",
        label: "Search",
        category: "storage",
      },
    },
    {
      id: "ec-q",
      type: 'architectureNode',
      position: { x: 900, y: 460 },
      data: {
        componentId: "message-queue",
        label: "Queue",
        category: "communication",
      },
    },
    {
      id: "ec-worker",
      type: 'architectureNode',
      position: { x: 1140, y: 460 },
      data: {
        componentId: "background-workers",
        label: "Workers",
        category: "compute",
      },
    },
    {
      id: "ec-s3",
      type: 'architectureNode',
      position: { x: 1140, y: 360 },
      data: {
        componentId: "object-storage",
        label: "Object Storage",
        category: "storage",
      },
    },
    ],
    edges: [
    {
      id: "ec1",
      source: "ec-client",
      target: "ec-cdn",
      label: "Static",
    },
    {
      id: "ec2",
      source: "ec-client",
      target: "ec-waf",
      label: "HTTPS",
    },
    {
      id: "ec3",
      source: "ec-waf",
      target: "ec-lb",
      label: "HTTPS",
    },
    {
      id: "ec4",
      source: "ec-lb",
      target: "ec-gw",
      label: "HTTPS",
    },
    {
      id: "ec5",
      source: "ec-gw",
      target: "ec-auth",
      label: "JWT/OIDC",
    },
    {
      id: "ec6",
      source: "ec-gw",
      target: "ec-app",
      label: "REST",
    },
    {
      id: "ec7",
      source: "ec-app",
      target: "ec-redis",
      label: "Cache Lookup",
      animated: true,
    },
    {
      id: "ec8",
      source: "ec-app",
      target: "ec-sql",
      label: "SQL",
    },
    {
      id: "ec9",
      source: "ec-app",
      target: "ec-search",
      label: "Index query",
    },
    {
      id: "ec10",
      source: "ec-app",
      target: "ec-q",
      label: "Publish",
      animated: true,
    },
    {
      id: "ec11",
      source: "ec-q",
      target: "ec-worker",
      label: "Consume",
    },
    {
      id: "ec12",
      source: "ec-app",
      target: "ec-s3",
      label: "Signed upload",
    },
    {
      id: "ec13",
      source: "ec-cdn",
      target: "ec-s3",
      label: "Origin fetch",
    },
    ],
  },
  {
    id: "arch-notifications",
    name: "Notification Fan-out",
    description: "API de notificações com outbox, tópicos pub/sub, workers por canal (push/email/SMS), rate limit de providers e DLQ.",
    nodes: [
    {
      id: "nt-prod",
      type: 'architectureNode',
      position: { x: 80, y: 160 },
      data: {
        componentId: "modular-monolith",
        label: "Producer Services",
        category: "compute",
      },
    },
    {
      id: "nt-outbox",
      type: 'architectureNode',
      position: { x: 320, y: 160 },
      data: {
        componentId: "transactional-outbox",
        label: "Transactional Outbox",
        category: "communication",
      },
    },
    {
      id: "nt-bus",
      type: 'architectureNode',
      position: { x: 560, y: 160 },
      data: {
        componentId: "pub-sub",
        label: "Pub/Sub Bus",
        category: "communication",
      },
    },
    {
      id: "nt-push",
      type: 'architectureNode',
      position: { x: 820, y: 40 },
      data: {
        componentId: "background-workers",
        label: "Push Workers",
        category: "compute",
      },
    },
    {
      id: "nt-email",
      type: 'architectureNode',
      position: { x: 820, y: 160 },
      data: {
        componentId: "background-workers",
        label: "Email Workers",
        category: "compute",
      },
    },
    {
      id: "nt-sms",
      type: 'architectureNode',
      position: { x: 820, y: 280 },
      data: {
        componentId: "background-workers",
        label: "SMS Workers",
        category: "compute",
      },
    },
    {
      id: "nt-rl",
      type: 'architectureNode',
      position: { x: 1060, y: 160 },
      data: {
        componentId: "rate-limiter",
        label: "Provider Rate Limits",
        category: "security",
      },
    },
    {
      id: "nt-dlq",
      type: 'architectureNode',
      position: { x: 820, y: 420 },
      data: {
        componentId: "dead-letter-queue",
        label: "DLQ",
        category: "communication",
      },
    },
    {
      id: "nt-obs",
      type: 'architectureNode',
      position: { x: 560, y: 360 },
      data: {
        componentId: "metrics",
        label: "Metrics & Alerts",
        category: "observability",
      },
    },
    ],
    edges: [
    {
      id: "nt1",
      source: "nt-prod",
      target: "nt-outbox",
      label: "Same TX",
    },
    {
      id: "nt2",
      source: "nt-outbox",
      target: "nt-bus",
      label: "Publish",
      animated: true,
    },
    {
      id: "nt3",
      source: "nt-bus",
      target: "nt-push",
      label: "Subscribe",
    },
    {
      id: "nt4",
      source: "nt-bus",
      target: "nt-email",
      label: "Subscribe",
    },
    {
      id: "nt5",
      source: "nt-bus",
      target: "nt-sms",
      label: "Subscribe",
    },
    {
      id: "nt6",
      source: "nt-push",
      target: "nt-rl",
      label: "Quota",
    },
    {
      id: "nt7",
      source: "nt-email",
      target: "nt-rl",
      label: "Quota",
    },
    {
      id: "nt8",
      source: "nt-sms",
      target: "nt-rl",
      label: "Quota",
    },
    {
      id: "nt9",
      source: "nt-email",
      target: "nt-dlq",
      label: "Poison",
    },
    {
      id: "nt10",
      source: "nt-bus",
      target: "nt-obs",
      label: "Lag metrics",
    },
    ],
  },
  {
    id: "arch-rag",
    name: "AI RAG Platform",
    description: "Ingestão async, embedding service, vector DB, LLM gateway com quotas e app de query com filtros ACL multi-tenant.",
    nodes: [
    {
      id: "rag-user",
      type: 'architectureNode',
      position: { x: 60, y: 120 },
      data: {
        componentId: "web-client",
        label: "Admin / Apps",
        category: "clients",
      },
    },
    {
      id: "rag-gw",
      type: 'architectureNode',
      position: { x: 280, y: 120 },
      data: {
        componentId: "api-gateway",
        label: "API Gateway",
        category: "apis",
      },
    },
    {
      id: "rag-app",
      type: 'architectureNode',
      position: { x: 520, y: 120 },
      data: {
        componentId: "microservices",
        label: "RAG Orchestrator",
        category: "compute",
      },
    },
    {
      id: "rag-llm",
      type: 'architectureNode',
      position: { x: 760, y: 40 },
      data: {
        componentId: "llm-gateway",
        label: "LLM Gateway",
        category: "ai",
      },
    },
    {
      id: "rag-emb",
      type: 'architectureNode',
      position: { x: 760, y: 200 },
      data: {
        componentId: "embedding-service",
        label: "Embedding Service",
        category: "ai",
      },
    },
    {
      id: "rag-q",
      type: 'architectureNode',
      position: { x: 520, y: 300 },
      data: {
        componentId: "message-queue",
        label: "Ingest Queue",
        category: "communication",
      },
    },
    {
      id: "rag-worker",
      type: 'architectureNode',
      position: { x: 760, y: 300 },
      data: {
        componentId: "background-workers",
        label: "Ingest Workers",
        category: "compute",
      },
    },
    {
      id: "rag-obj",
      type: 'architectureNode',
      position: { x: 1000, y: 300 },
      data: {
        componentId: "object-storage",
        label: "Raw Documents",
        category: "storage",
      },
    },
    {
      id: "rag-vec",
      type: 'architectureNode',
      position: { x: 1000, y: 200 },
      data: {
        componentId: "vector-database",
        label: "Vector DB",
        category: "databases",
      },
    },
    {
      id: "rag-sql",
      type: 'architectureNode',
      position: { x: 1000, y: 80 },
      data: {
        componentId: "sql-database",
        label: "Metadata & ACL",
        category: "databases",
      },
    },
    {
      id: "rag-trace",
      type: 'architectureNode',
      position: { x: 520, y: 420 },
      data: {
        componentId: "distributed-tracing",
        label: "Tracing",
        category: "observability",
      },
    },
    ],
    edges: [
    {
      id: "r1",
      source: "rag-user",
      target: "rag-gw",
      label: "HTTPS",
    },
    {
      id: "r2",
      source: "rag-gw",
      target: "rag-app",
      label: "REST",
    },
    {
      id: "r3",
      source: "rag-app",
      target: "rag-llm",
      label: "Chat/completions",
      animated: true,
    },
    {
      id: "r4",
      source: "rag-app",
      target: "rag-vec",
      label: "ANN query",
    },
    {
      id: "r5",
      source: "rag-app",
      target: "rag-sql",
      label: "ACL + metadata",
    },
    {
      id: "r6",
      source: "rag-gw",
      target: "rag-q",
      label: "Ingest job",
    },
    {
      id: "r7",
      source: "rag-q",
      target: "rag-worker",
      label: "Consume",
    },
    {
      id: "r8",
      source: "rag-worker",
      target: "rag-obj",
      label: "Store raw",
    },
    {
      id: "r9",
      source: "rag-worker",
      target: "rag-emb",
      label: "Embed chunks",
    },
    {
      id: "r10",
      source: "rag-emb",
      target: "rag-vec",
      label: "Upsert vectors",
    },
    {
      id: "r11",
      source: "rag-app",
      target: "rag-trace",
      label: "Trace context",
    },
    ],
  },
];

export const predefinedArchitecturesById: Record<string, PredefinedArchitecture> =
  Object.fromEntries(predefinedArchitectures.map((a) => [a.id, a]))

export function getPredefinedArchitectureById(id: string) {
  return predefinedArchitecturesById[id]
}
