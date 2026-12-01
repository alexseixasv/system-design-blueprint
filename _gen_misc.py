# -*- coding: utf-8 -*-
import json
from pathlib import Path

ROOT = Path(r"c:\Users\Alexs\Desktop\alex-repos\system-design-blueprint\frontend\src\data")

def S(s): return json.dumps(s, ensure_ascii=False)
def A(items):
    return "[\n    " + ",\n    ".join(S(i) for i in items) + ",\n  ]"

# ── Interview phrases ──────────────────────────────────────────────────
phrases = [
  ("req-clarify", "requirements",
   "Before jumping into the architecture, I would like to clarify the functional and non-functional requirements.",
   "Abre a entrevista com disciplina: evita desenhar antes de alinhar escopo, NFRs e restrições."),
  ("req-scope", "requirements",
   "For this interview, I will focus on the core user journey and explicitly exclude secondary features unless we have time.",
   "Negocia escopo. Mostra priorização e evita tentar desenhar o produto inteiro em 45 minutos."),
  ("req-assume", "requirements",
   "I will assume a read/write ratio of about 100:1 and that slightly stale catalog data is acceptable for 30 seconds. Please correct me if that is wrong.",
   "Torna assumptions numéricas e de consistência explícitas, convidando correção do entrevistador."),
  ("req-consistency", "requirements",
   "Which workflows require strong consistency, and where is eventual consistency acceptable?",
   "Separa caminhos financeiros/estoque de caminhos de leitura, guiando escolhas de banco e cache."),
  ("cap-order", "capacity",
   "I will do a back-of-the-envelope estimate to understand the order of magnitude before choosing components.",
   "Sinaliza que capacity estimation é para orientar decisões, não para precisão artificial."),
  ("cap-rps", "capacity",
   "With 1 million DAU and 20 requests per user per day, we are around 230 average RPS, and with a 10x peak multiplier about 2.3k peak RPS.",
   "Exemplo de narração de cálculo: DAU × req × pico, verbalizando Average vs Peak RPS."),
  ("cap-storage", "capacity",
   "I am estimating daily storage growth from writes times average record size, then applying retention and replication factor.",
   "Explica a cadeia storage → retention → replication sem pular passos."),
  ("cap-littles", "capacity",
   "Using Little's Law, concurrent in-flight requests are roughly RPS times average latency in seconds — that is not the same as concurrent users.",
   "Previne a confusão clássica entre usuários concorrentes e requests em voo."),
  ("api-contract", "api-data",
   "I would start by defining the key API endpoints and the core entities that need to be persisted.",
   "Transição natural para contratos e modelo de dados antes do diagrama completo."),
  ("api-idempotent", "api-data",
   "For payment and order creation, the API must accept an Idempotency-Key so client retries are safe.",
   "Conecta design de API a corretude sob retry — tema avançado valorizado em interviews."),
  ("data-access", "api-data",
   "I want to model the schema around the primary access patterns, not only around normalized entities.",
   "Mostra maturidade: access patterns guiam indexes, shards e aggregates."),
  ("hl-simple", "high-level",
   "Based on these assumptions, I would start with the simplest architecture that satisfies the requirements.",
   "Âncora do framework: start simple, depois escala com evidência."),
  ("hl-walkthrough", "high-level",
   "Let me walk through the request path end to end: client, edge, API, application, data stores, and asynchronous workers.",
   "Estrutura o diagrama em camadas, facilitando o acompanhamento do entrevistador."),
  ("hl-sync-async", "high-level",
   "I will keep the user-facing path synchronous for acknowledgment, and move heavy work to queues and workers.",
   "Explica a separação request path vs async path com intenção de latência."),
  ("dd-bottleneck", "deep-dive",
   "The main bottleneck I expect is the write path to the primary database under checkout spikes, so I will deep dive there.",
   "Escolhe deep dive pelo risco, não por preferência tecnológica."),
  ("dd-cache", "deep-dive",
   "For the read-heavy catalog I would use cache-aside with a clear TTL and invalidation strategy, and measure hit ratio in production.",
   "Detalha padrão de cache com operação e métricas — evita 'coloca Redis' vazio."),
  ("dd-scale", "deep-dive",
   "If the primary becomes write-saturated, I would first optimize queries and partition hot tables before considering full sharding.",
   "Mostra ordem responsável de scaling: optimize → partition → shard."),
  ("dd-failure", "deep-dive",
   "If the payment provider times out, the circuit breaker opens, the order stays in a pending state, and a worker reconciles via webhooks and polling.",
   "Narra failure mode concreto com estados e reconciliação."),
  ("to-cap", "trade-offs",
   "The main trade-off here is between consistency, availability, and operational complexity.",
   "Fecha decisões com o triângulo clássico + custo operacional."),
  ("to-alt", "trade-offs",
   "An alternative would be a modular monolith with a transactional database; we would move to services only when team or scaling boundaries demand it.",
   "Apresenta alternativa mais simples e critério de migração — sinal forte de senioridade."),
  ("to-validate", "trade-offs",
   "I would validate this assumption through load testing and production metrics.",
   "Evita dogmatismo: decisões devem ser verificáveis empiricamente."),
  ("to-summary", "trade-offs",
   "To summarize: we scoped the core flows, estimated peak load, proposed a staged architecture, and the next scaling step would be protecting the write path with idempotency and queues.",
   "Script de fechamento completo em 2–3 frases."),
  ("gen-correct", "general",
   "That is a fair challenge — if we need stricter freshness, I would bypass cache for that read path or use short TTLs with version checks.",
   "Mostra flexibilidade quando o entrevistador empurra uma restrição nova."),
  ("gen-time", "general",
   "I am mindful of time, so I will sketch the high-level design now and deep dive into the highest-risk component next.",
   "Gerencia o relógio da entrevista de forma profissional."),
]

ip = []
ip.append("import type { InterviewPhrase } from '../types/architecture';\n\n")
ip.append("/** English interview phrases with Portuguese explanations. */\n\n")
ip.append("export const interviewPhrases: InterviewPhrase[] = [\n")
for (pid, phase, en, pt) in phrases:
    ip.append(f"""  {{
    id: {S(pid)},
    english: {S(en)},
    portugueseExplanation: {S(pt)},
    phase: {S(phase)},
  }},
""")
ip.append("];\n\n")
ip.append("export const interviewPhrasesByPhase = (phase: InterviewPhrase['phase']) =>\n  interviewPhrases.filter((p) => p.phase === phase);\n")
(ROOT / "interview-phrases.ts").write_text("".join(ip), encoding="utf-8")
print(f"phrases: {len(phrases)}")

# ── Checklist ──────────────────────────────────────────────────────────
items = [
  ("requirements", "Requirements clarified", "Funcionais e não funcionais alinhados com o entrevistador ou explicitamente assumidos.", 1),
  ("requirements", "Scope defined", "Core journeys incluídos; features secundárias excluídas com justificativa.", 2),
  ("requirements", "Assumptions documented", "Números, consistência e restrições ditas em voz alta e abertas a correção.", 3),
  ("capacity", "Capacity estimated", "DAU → RPS → pico → storage/bandwidth em ordem de magnitude.", 4),
  ("design", "APIs identified", "Endpoints principais e semântica (incl. idempotência onde necessário).", 5),
  ("design", "Data model explained", "Entidades, access patterns, índices e escolha de stores.", 6),
  ("design", "High-level architecture designed", "Fluxo ponta a ponta cobrindo client, edge, app, data e async.", 7),
  ("design", "Bottlenecks identified", "Onde o sistema dói primeiro sob carga (CPU, DB writes, fan-out, etc.).", 8),
  ("design", "Scaling strategy explained", "Vertical/horizontal, cache, réplicas, filas, partition/shard — na ordem certa.", 9),
  ("reliability", "Consistency discussed", "Onde strong vs eventual; impacto no usuário.", 10),
  ("reliability", "Failure scenarios considered", "Timeouts, retries, DLQ, degradação graciosa, AZ/region loss.", 11),
  ("security", "Security considered", "Authn/authz, secrets, rate limit, proteção de PII e superfície pública.", 12),
  ("reliability", "Observability considered", "Métricas RED/USE, logs estruturados, tracing, alertas acionáveis.", 13),
  ("trade-offs", "Trade-offs justified", "Alternativas reais comparadas; custo operacional incluído.", 14),
  ("trade-offs", "Unnecessary complexity avoided", "Nenhum componente sem precondition e dor correspondente.", 15),
]

ck = []
ck.append("import type { ChecklistItem } from '../types/architecture';\n\n")
ck.append("/** Final System Design interview checklist. */\n\n")
ck.append("export const checklistItems: ChecklistItem[] = [\n")
for i, (cat, label, desc, order) in enumerate(items, 1):
    ck.append(f"""  {{
    id: {S(f'check-{order:02d}')},
    label: {S(label)},
    description: {S(desc)},
    category: {S(cat)},
    order: {order},
  }},
""")
ck.append("];\n\n")
ck.append("export const checklistSorted = [...checklistItems].sort((a, b) => a.order - b.order);\n")
(ROOT / "checklist.ts").write_text("".join(ck), encoding="utf-8")
print(f"checklist: {len(items)}")

# ── Predefined architectures ───────────────────────────────────────────
def node(nid, cid, label, cat, x, y):
    return {
        "id": nid,
        "type": "architectureNode",
        "position": {"x": x, "y": y},
        "data": {"componentId": cid, "label": label, "category": cat},
    }

def edge(eid, src, tgt, label, animated=False):
    e = {"id": eid, "source": src, "target": tgt, "label": label}
    if animated:
        e["animated"] = True
    return e

archs = []

# 1) URL Shortener
archs.append({
  "id": "arch-url-shortener",
  "name": "URL Shortener (MVP → Scale)",
  "description": "Clientes → DNS/CDN → LB → API → app stateless → Redis cache + KV/SQL mapping; object storage não necessário no core path.",
  "nodes": [
    node("n-web", "web-client", "Web / Mobile Clients", "clients", 80, 120),
    node("n-dns", "dns", "DNS", "networking", 300, 40),
    node("n-cdn", "cdn", "CDN (optional)", "networking", 300, 160),
    node("n-lb", "load-balancer", "Load Balancer", "networking", 520, 120),
    node("n-api", "api-gateway", "API Gateway", "apis", 740, 120),
    node("n-app", "modular-monolith", "URL Service", "compute", 960, 120),
    node("n-redis", "redis", "Redis Cache", "caching", 960, 300),
    node("n-db", "key-value-database", "Mapping Store", "databases", 1180, 120),
    node("n-rl", "rate-limiter", "Rate Limiter", "security", 740, 300),
  ],
  "edges": [
    edge("e1", "n-web", "n-dns", "Lookup"),
    edge("e2", "n-dns", "n-lb", "A/AAAA"),
    edge("e3", "n-web", "n-cdn", "HTTPS assets"),
    edge("e4", "n-lb", "n-api", "HTTPS"),
    edge("e5", "n-api", "n-rl", "Quota check"),
    edge("e6", "n-api", "n-app", "REST"),
    edge("e7", "n-app", "n-redis", "Cache Lookup", True),
    edge("e8", "n-app", "n-db", "Get/Put mapping"),
  ],
})

# 2) E-commerce starter
archs.append({
  "id": "arch-ecommerce-starter",
  "name": "E-commerce Starter (Modular Monolith)",
  "description": "Arquitetura inicial para ~1k–100k DAU: edge, API, modular monolith, PostgreSQL, Redis, fila para emails e object storage para imagens.",
  "nodes": [
    node("ec-client", "web-client", "Storefront", "clients", 60, 140),
    node("ec-cdn", "cdn", "CDN", "networking", 260, 40),
    node("ec-waf", "waf", "WAF", "security", 260, 180),
    node("ec-lb", "load-balancer", "Load Balancer", "networking", 460, 140),
    node("ec-gw", "api-gateway", "API Gateway", "apis", 660, 140),
    node("ec-auth", "authentication", "Auth", "security", 660, 320),
    node("ec-app", "modular-monolith", "Shop Monolith", "compute", 900, 140),
    node("ec-redis", "redis", "Redis", "caching", 900, 320),
    node("ec-sql", "sql-database", "PostgreSQL", "databases", 1140, 80),
    node("ec-search", "search-engine", "Search", "storage", 1140, 240),
    node("ec-q", "message-queue", "Queue", "communication", 900, 460),
    node("ec-worker", "background-workers", "Workers", "compute", 1140, 460),
    node("ec-s3", "object-storage", "Object Storage", "storage", 1140, 360),
  ],
  "edges": [
    edge("ec1", "ec-client", "ec-cdn", "Static"),
    edge("ec2", "ec-client", "ec-waf", "HTTPS"),
    edge("ec3", "ec-waf", "ec-lb", "HTTPS"),
    edge("ec4", "ec-lb", "ec-gw", "HTTPS"),
    edge("ec5", "ec-gw", "ec-auth", "JWT/OIDC"),
    edge("ec6", "ec-gw", "ec-app", "REST"),
    edge("ec7", "ec-app", "ec-redis", "Cache Lookup", True),
    edge("ec8", "ec-app", "ec-sql", "SQL"),
    edge("ec9", "ec-app", "ec-search", "Index query"),
    edge("ec10", "ec-app", "ec-q", "Publish", True),
    edge("ec11", "ec-q", "ec-worker", "Consume"),
    edge("ec12", "ec-app", "ec-s3", "Signed upload"),
    edge("ec13", "ec-cdn", "ec-s3", "Origin fetch"),
  ],
})

# 3) Event-driven notifications
archs.append({
  "id": "arch-notifications",
  "name": "Notification Fan-out",
  "description": "API de notificações com outbox, tópicos pub/sub, workers por canal (push/email/SMS), rate limit de providers e DLQ.",
  "nodes": [
    node("nt-prod", "modular-monolith", "Producer Services", "compute", 80, 160),
    node("nt-outbox", "transactional-outbox", "Transactional Outbox", "communication", 320, 160),
    node("nt-bus", "pub-sub", "Pub/Sub Bus", "communication", 560, 160),
    node("nt-push", "background-workers", "Push Workers", "compute", 820, 40),
    node("nt-email", "background-workers", "Email Workers", "compute", 820, 160),
    node("nt-sms", "background-workers", "SMS Workers", "compute", 820, 280),
    node("nt-rl", "rate-limiter", "Provider Rate Limits", "security", 1060, 160),
    node("nt-dlq", "dead-letter-queue", "DLQ", "communication", 820, 420),
    node("nt-obs", "metrics", "Metrics & Alerts", "observability", 560, 360),
  ],
  "edges": [
    edge("nt1", "nt-prod", "nt-outbox", "Same TX"),
    edge("nt2", "nt-outbox", "nt-bus", "Publish", True),
    edge("nt3", "nt-bus", "nt-push", "Subscribe"),
    edge("nt4", "nt-bus", "nt-email", "Subscribe"),
    edge("nt5", "nt-bus", "nt-sms", "Subscribe"),
    edge("nt6", "nt-push", "nt-rl", "Quota"),
    edge("nt7", "nt-email", "nt-rl", "Quota"),
    edge("nt8", "nt-sms", "nt-rl", "Quota"),
    edge("nt9", "nt-email", "nt-dlq", "Poison"),
    edge("nt10", "nt-bus", "nt-obs", "Lag metrics"),
  ],
})

# 4) AI RAG
archs.append({
  "id": "arch-rag",
  "name": "AI RAG Platform",
  "description": "Ingestão async, embedding service, vector DB, LLM gateway com quotas e app de query com filtros ACL multi-tenant.",
  "nodes": [
    node("rag-user", "web-client", "Admin / Apps", "clients", 60, 120),
    node("rag-gw", "api-gateway", "API Gateway", "apis", 280, 120),
    node("rag-app", "microservices", "RAG Orchestrator", "compute", 520, 120),
    node("rag-llm", "llm-gateway", "LLM Gateway", "ai", 760, 40),
    node("rag-emb", "embedding-service", "Embedding Service", "ai", 760, 200),
    node("rag-q", "message-queue", "Ingest Queue", "communication", 520, 300),
    node("rag-worker", "background-workers", "Ingest Workers", "compute", 760, 300),
    node("rag-obj", "object-storage", "Raw Documents", "storage", 1000, 300),
    node("rag-vec", "vector-database", "Vector DB", "databases", 1000, 200),
    node("rag-sql", "sql-database", "Metadata & ACL", "databases", 1000, 80),
    node("rag-trace", "distributed-tracing", "Tracing", "observability", 520, 420),
  ],
  "edges": [
    edge("r1", "rag-user", "rag-gw", "HTTPS"),
    edge("r2", "rag-gw", "rag-app", "REST"),
    edge("r3", "rag-app", "rag-llm", "Chat/completions", True),
    edge("r4", "rag-app", "rag-vec", "ANN query"),
    edge("r5", "rag-app", "rag-sql", "ACL + metadata"),
    edge("r6", "rag-gw", "rag-q", "Ingest job"),
    edge("r7", "rag-q", "rag-worker", "Consume"),
    edge("r8", "rag-worker", "rag-obj", "Store raw"),
    edge("r9", "rag-worker", "rag-emb", "Embed chunks"),
    edge("r10", "rag-emb", "rag-vec", "Upsert vectors"),
    edge("r11", "rag-app", "rag-trace", "Trace context"),
  ],
})

def emit_node(n):
    return f"""    {{
      id: {S(n['id'])},
      type: 'architectureNode',
      position: {{ x: {n['position']['x']}, y: {n['position']['y']} }},
      data: {{
        componentId: {S(n['data']['componentId'])},
        label: {S(n['data']['label'])},
        category: {S(n['data']['category'])},
      }},
    }}"""

def emit_edge(e):
    anim = ",\n      animated: true" if e.get("animated") else ""
    return f"""    {{
      id: {S(e['id'])},
      source: {S(e['source'])},
      target: {S(e['target'])},
      label: {S(e['label'])}{anim},
    }}"""

pa = []
pa.append("import type { PredefinedArchitecture } from '../types/architecture';\n\n")
pa.append("/** Sample React Flow architectures for the builder. */\n\n")
pa.append("export const predefinedArchitectures: PredefinedArchitecture[] = [\n")
for a in archs:
    pa.append("  {\n")
    pa.append(f"    id: {S(a['id'])},\n")
    pa.append(f"    name: {S(a['name'])},\n")
    pa.append(f"    description: {S(a['description'])},\n")
    pa.append("    nodes: [\n")
    pa.append(",\n".join(emit_node(n) for n in a["nodes"]))
    pa.append(",\n    ],\n")
    pa.append("    edges: [\n")
    pa.append(",\n".join(emit_edge(e) for e in a["edges"]))
    pa.append(",\n    ],\n")
    pa.append("  },\n")
pa.append("];\n\n")
pa.append("export const predefinedArchitecturesById: Record<string, PredefinedArchitecture> =\n  Object.fromEntries(predefinedArchitectures.map((a) => [a.id, a]));\n")
(ROOT / "predefined-architectures.ts").write_text("".join(pa), encoding="utf-8")
print(f"architectures: {len(archs)}")
