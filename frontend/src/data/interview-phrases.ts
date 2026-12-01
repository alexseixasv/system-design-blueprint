import type { InterviewPhrase } from '../types/architecture';

/** English interview phrases with Portuguese explanations. */

export const interviewPhrases: InterviewPhrase[] = [
  {
    id: "req-clarify",
    english: "Before jumping into the architecture, I would like to clarify the functional and non-functional requirements.",
    portugueseExplanation: "Abre a entrevista com disciplina: evita desenhar antes de alinhar escopo, NFRs e restrições.",
    phase: "requirements",
  },
  {
    id: "req-scope",
    english: "For this interview, I will focus on the core user journey and explicitly exclude secondary features unless we have time.",
    portugueseExplanation: "Negocia escopo. Mostra priorização e evita tentar desenhar o produto inteiro em 45 minutos.",
    phase: "requirements",
  },
  {
    id: "req-assume",
    english: "I will assume a read/write ratio of about 100:1 and that slightly stale catalog data is acceptable for 30 seconds. Please correct me if that is wrong.",
    portugueseExplanation: "Torna assumptions numéricas e de consistência explícitas, convidando correção do entrevistador.",
    phase: "requirements",
  },
  {
    id: "req-consistency",
    english: "Which workflows require strong consistency, and where is eventual consistency acceptable?",
    portugueseExplanation: "Separa caminhos financeiros/estoque de caminhos de leitura, guiando escolhas de banco e cache.",
    phase: "requirements",
  },
  {
    id: "cap-order",
    english: "I will do a back-of-the-envelope estimate to understand the order of magnitude before choosing components.",
    portugueseExplanation: "Sinaliza que capacity estimation é para orientar decisões, não para precisão artificial.",
    phase: "capacity",
  },
  {
    id: "cap-rps",
    english: "With 1 million DAU and 20 requests per user per day, we are around 230 average RPS, and with a 10x peak multiplier about 2.3k peak RPS.",
    portugueseExplanation: "Exemplo de narração de cálculo: DAU × req × pico, verbalizando Average vs Peak RPS.",
    phase: "capacity",
  },
  {
    id: "cap-storage",
    english: "I am estimating daily storage growth from writes times average record size, then applying retention and replication factor.",
    portugueseExplanation: "Explica a cadeia storage → retention → replication sem pular passos.",
    phase: "capacity",
  },
  {
    id: "cap-littles",
    english: "Using Little's Law, concurrent in-flight requests are roughly RPS times average latency in seconds — that is not the same as concurrent users.",
    portugueseExplanation: "Previne a confusão clássica entre usuários concorrentes e requests em voo.",
    phase: "capacity",
  },
  {
    id: "api-contract",
    english: "I would start by defining the key API endpoints and the core entities that need to be persisted.",
    portugueseExplanation: "Transição natural para contratos e modelo de dados antes do diagrama completo.",
    phase: "api-data",
  },
  {
    id: "api-idempotent",
    english: "For payment and order creation, the API must accept an Idempotency-Key so client retries are safe.",
    portugueseExplanation: "Conecta design de API a corretude sob retry — tema avançado valorizado em interviews.",
    phase: "api-data",
  },
  {
    id: "data-access",
    english: "I want to model the schema around the primary access patterns, not only around normalized entities.",
    portugueseExplanation: "Mostra maturidade: access patterns guiam indexes, shards e aggregates.",
    phase: "api-data",
  },
  {
    id: "hl-simple",
    english: "Based on these assumptions, I would start with the simplest architecture that satisfies the requirements.",
    portugueseExplanation: "Âncora do framework: start simple, depois escala com evidência.",
    phase: "high-level",
  },
  {
    id: "hl-walkthrough",
    english: "Let me walk through the request path end to end: client, edge, API, application, data stores, and asynchronous workers.",
    portugueseExplanation: "Estrutura o diagrama em camadas, facilitando o acompanhamento do entrevistador.",
    phase: "high-level",
  },
  {
    id: "hl-sync-async",
    english: "I will keep the user-facing path synchronous for acknowledgment, and move heavy work to queues and workers.",
    portugueseExplanation: "Explica a separação request path vs async path com intenção de latência.",
    phase: "high-level",
  },
  {
    id: "dd-bottleneck",
    english: "The main bottleneck I expect is the write path to the primary database under checkout spikes, so I will deep dive there.",
    portugueseExplanation: "Escolhe deep dive pelo risco, não por preferência tecnológica.",
    phase: "deep-dive",
  },
  {
    id: "dd-cache",
    english: "For the read-heavy catalog I would use cache-aside with a clear TTL and invalidation strategy, and measure hit ratio in production.",
    portugueseExplanation: "Detalha padrão de cache com operação e métricas — evita 'coloca Redis' vazio.",
    phase: "deep-dive",
  },
  {
    id: "dd-scale",
    english: "If the primary becomes write-saturated, I would first optimize queries and partition hot tables before considering full sharding.",
    portugueseExplanation: "Mostra ordem responsável de scaling: optimize → partition → shard.",
    phase: "deep-dive",
  },
  {
    id: "dd-failure",
    english: "If the payment provider times out, the circuit breaker opens, the order stays in a pending state, and a worker reconciles via webhooks and polling.",
    portugueseExplanation: "Narra failure mode concreto com estados e reconciliação.",
    phase: "deep-dive",
  },
  {
    id: "to-cap",
    english: "The main trade-off here is between consistency, availability, and operational complexity.",
    portugueseExplanation: "Fecha decisões com o triângulo clássico + custo operacional.",
    phase: "trade-offs",
  },
  {
    id: "to-alt",
    english: "An alternative would be a modular monolith with a transactional database; we would move to services only when team or scaling boundaries demand it.",
    portugueseExplanation: "Apresenta alternativa mais simples e critério de migração — sinal forte de senioridade.",
    phase: "trade-offs",
  },
  {
    id: "to-validate",
    english: "I would validate this assumption through load testing and production metrics.",
    portugueseExplanation: "Evita dogmatismo: decisões devem ser verificáveis empiricamente.",
    phase: "trade-offs",
  },
  {
    id: "to-summary",
    english: "To summarize: we scoped the core flows, estimated peak load, proposed a staged architecture, and the next scaling step would be protecting the write path with idempotency and queues.",
    portugueseExplanation: "Script de fechamento completo em 2–3 frases.",
    phase: "trade-offs",
  },
  {
    id: "gen-correct",
    english: "That is a fair challenge — if we need stricter freshness, I would bypass cache for that read path or use short TTLs with version checks.",
    portugueseExplanation: "Mostra flexibilidade quando o entrevistador empurra uma restrição nova.",
    phase: "general",
  },
  {
    id: "gen-time",
    english: "I am mindful of time, so I will sketch the high-level design now and deep dive into the highest-risk component next.",
    portugueseExplanation: "Gerencia o relógio da entrevista de forma profissional.",
    phase: "general",
  },
];

export const interviewPhrasesByPhase = (phase: InterviewPhrase['phase']) =>
  interviewPhrases.filter((p) => p.phase === phase);
