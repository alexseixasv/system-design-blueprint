import type { ChecklistItem } from '../types/architecture';

/** Final System Design interview checklist. */

export const checklistItems: ChecklistItem[] = [
  {
    id: "check-01",
    label: "Requirements clarified",
    description: "Funcionais e não funcionais alinhados com o entrevistador ou explicitamente assumidos.",
    category: "requirements",
    order: 1,
  },
  {
    id: "check-02",
    label: "Scope defined",
    description: "Core journeys incluídos; features secundárias excluídas com justificativa.",
    category: "requirements",
    order: 2,
  },
  {
    id: "check-03",
    label: "Assumptions documented",
    description: "Números, consistência e restrições ditas em voz alta e abertas a correção.",
    category: "requirements",
    order: 3,
  },
  {
    id: "check-04",
    label: "Capacity estimated",
    description: "DAU → RPS → pico → storage/bandwidth em ordem de magnitude.",
    category: "capacity",
    order: 4,
  },
  {
    id: "check-05",
    label: "APIs identified",
    description: "Endpoints principais e semântica (incl. idempotência onde necessário).",
    category: "design",
    order: 5,
  },
  {
    id: "check-06",
    label: "Data model explained",
    description: "Entidades, access patterns, índices e escolha de stores.",
    category: "design",
    order: 6,
  },
  {
    id: "check-07",
    label: "High-level architecture designed",
    description: "Fluxo ponta a ponta cobrindo client, edge, app, data e async.",
    category: "design",
    order: 7,
  },
  {
    id: "check-08",
    label: "Bottlenecks identified",
    description: "Onde o sistema dói primeiro sob carga (CPU, DB writes, fan-out, etc.).",
    category: "design",
    order: 8,
  },
  {
    id: "check-09",
    label: "Scaling strategy explained",
    description: "Vertical/horizontal, cache, réplicas, filas, partition/shard — na ordem certa.",
    category: "design",
    order: 9,
  },
  {
    id: "check-10",
    label: "Consistency discussed",
    description: "Onde strong vs eventual; impacto no usuário.",
    category: "reliability",
    order: 10,
  },
  {
    id: "check-11",
    label: "Failure scenarios considered",
    description: "Timeouts, retries, DLQ, degradação graciosa, AZ/region loss.",
    category: "reliability",
    order: 11,
  },
  {
    id: "check-12",
    label: "Security considered",
    description: "Authn/authz, secrets, rate limit, proteção de PII e superfície pública.",
    category: "security",
    order: 12,
  },
  {
    id: "check-13",
    label: "Observability considered",
    description: "Métricas RED/USE, logs estruturados, tracing, alertas acionáveis.",
    category: "reliability",
    order: 13,
  },
  {
    id: "check-14",
    label: "Trade-offs justified",
    description: "Alternativas reais comparadas; custo operacional incluído.",
    category: "trade-offs",
    order: 14,
  },
  {
    id: "check-15",
    label: "Unnecessary complexity avoided",
    description: "Nenhum componente sem precondition e dor correspondente.",
    category: "trade-offs",
    order: 15,
  },
];

export const checklistSorted = [...checklistItems].sort(
  (a, b) => (a.order ?? 0) - (b.order ?? 0),
)

export function getChecklistSorted() {
  return checklistSorted
}

export function getChecklistItemById(id: string) {
  return checklistItems.find((item) => item.id === id)
}
