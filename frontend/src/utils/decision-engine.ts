export type ConsistencyModel = 'strong' | 'eventual'
export type GeoScope = 'single' | 'multi'

export interface RequirementsProfile {
  dau: number
  rpsEstimate?: number
  needsRealtime: boolean
  needsSearch: boolean
  needsObjectStorage: boolean
  needsAsync: boolean
  consistency: ConsistencyModel
  geo: GeoScope
  latencyMs?: number
  peakMultiplier?: number
  domain?: string
}

export interface DecisionExplanation {
  componentId: string
  reason: string
}

export interface ArchitectureRecommendation {
  recommended: string[]
  optional: string[]
  unnecessary: string[]
  explanations: DecisionExplanation[]
  assumptions: string[]
  tradeOffs: string[]
  bottlenecks: string[]
  validationSteps: string[]
}

const HIGH_TRAFFIC_DAU = 50_000
const HIGH_TRAFFIC_RPS = 500
const SPIKE_MULTIPLIER = 3
const LOW_LATENCY_MS = 100

function unique(ids: string[]): string[] {
  return [...new Set(ids)]
}

function estimateRps(profile: RequirementsProfile): number {
  if (profile.rpsEstimate !== undefined && Number.isFinite(profile.rpsEstimate)) {
    return profile.rpsEstimate
  }
  // Conservative educational default: ~10 requests/user/day.
  return (profile.dau * 10) / 86_400
}

function isHighTraffic(profile: RequirementsProfile, rps: number): boolean {
  const peak = rps * (profile.peakMultiplier ?? 1)
  return profile.dau >= HIGH_TRAFFIC_DAU || peak >= HIGH_TRAFFIC_RPS
}

/**
 * Deterministic, explainable architecture recommendation engine.
 * No LLM calls — pure rule evaluation for guided builder mode.
 */
export function recommendArchitecture(
  profile: RequirementsProfile,
): ArchitectureRecommendation {
  const recommended: string[] = []
  const optional: string[] = []
  const unnecessary: string[] = []
  const explanations: DecisionExplanation[] = []
  const assumptions: string[] = []
  const tradeOffs: string[] = []
  const bottlenecks: string[] = []
  const validationSteps: string[] = []

  const rps = estimateRps(profile)
  const highTraffic = isHighTraffic(profile, rps)
  const peakMultiplier = profile.peakMultiplier ?? 1

  assumptions.push(
    profile.rpsEstimate === undefined
      ? 'RPS estimated as DAU × 10 / 86,400 when rpsEstimate is omitted.'
      : 'Using caller-supplied rpsEstimate for traffic decisions.',
  )
  assumptions.push(
    'Recommendations are educational starting points, not production blueprints.',
  )

  // Baseline always-on educational components for a networked service.
  recommended.push('api-gateway', 'application-server', 'observability')
  explanations.push(
    {
      componentId: 'api-gateway',
      reason:
        'Provides a single entry point for routing, authn/authz hooks, and cross-cutting policies.',
    },
    {
      componentId: 'application-server',
      reason:
        'Hosts core business logic; start with the simplest deployable unit that meets requirements.',
    },
    {
      componentId: 'observability',
      reason:
        'Metrics, logs, and traces are required to validate capacity assumptions and diagnose failures.',
    },
  )

  if (highTraffic) {
    recommended.push('load-balancer', 'auto-scaling')
    explanations.push(
      {
        componentId: 'load-balancer',
        reason: `High traffic signal (DAU=${profile.dau}, ~${rps.toFixed(1)} avg RPS) justifies distributing requests across instances.`,
      },
      {
        componentId: 'auto-scaling',
        reason:
          'Horizontal scaling absorbs load growth and peak multipliers without redesigning the request path.',
      },
    )
    bottlenecks.push(
      'Application instances and downstream datastores become the first saturation points under peak RPS.',
    )
  } else {
    unnecessary.push('microservices')
    explanations.push({
      componentId: 'microservices',
      reason:
        'Low/moderate traffic does not justify distributed service sprawl; a modular monolith is usually enough.',
    })
    tradeOffs.push(
      'Prefer a modular monolith early: lower ops cost, defer service boundaries until clear bottlenecks appear.',
    )
  }

  if (peakMultiplier >= SPIKE_MULTIPLIER) {
    optional.push('rate-limiter', 'message-queue')
    explanations.push(
      {
        componentId: 'rate-limiter',
        reason: `Peak multiplier ${peakMultiplier}× can create bursty load; rate limiting protects origin capacity.`,
      },
      {
        componentId: 'message-queue',
        reason:
          'Queues smooth unpredictable spikes by absorbing work that does not need synchronous responses.',
      },
    )
  }

  if (profile.needsRealtime) {
    recommended.push('websockets', 'sse')
    explanations.push(
      {
        componentId: 'websockets',
        reason:
          'Realtime bidirectional communication (chat, collaboration, live sync) maps cleanly to WebSockets.',
      },
      {
        componentId: 'sse',
        reason:
          'Server-Sent Events are a lighter alternative for server→client notification streams when uplink is not required.',
      },
    )
    tradeOffs.push(
      'WebSockets add connection state and sticky-session/LB complexity; SSE is simpler for one-way updates.',
    )
    bottlenecks.push(
      'Persistent connections pressure memory and load-balancer connection limits more than raw RPS suggests.',
    )
  } else {
    unnecessary.push('websockets')
    explanations.push({
      componentId: 'websockets',
      reason:
        'Realtime channels are unnecessary without interactive or push requirements; prefer request/response.',
    })
  }

  if (profile.needsSearch) {
    recommended.push('search-engine')
    explanations.push({
      componentId: 'search-engine',
      reason:
        'Full-text relevance, ranking, and inverted indexes are better served by a dedicated search engine than primary OLTP queries.',
    })
    tradeOffs.push(
      'Search indexes are eventually consistent with the source of truth; plan dual-write or CDC indexing.',
    )
  } else {
    unnecessary.push('search-engine')
    explanations.push({
      componentId: 'search-engine',
      reason:
        'Without full-text/search requirements, a search cluster adds cost and sync complexity.',
    })
  }

  if (profile.needsObjectStorage) {
    recommended.push('object-storage', 'cdn')
    explanations.push(
      {
        componentId: 'object-storage',
        reason:
          'Large binary files (images, video, documents) belong in object storage, not the primary database.',
      },
      {
        componentId: 'cdn',
        reason:
          'A CDN reduces origin bandwidth and latency for globally consumed static/media objects.',
      },
    )
  } else {
    unnecessary.push('object-storage')
    explanations.push({
      componentId: 'object-storage',
      reason:
        'No large-file requirement was declared; keep blobs out of scope until needed.',
    })
  }

  if (profile.needsAsync) {
    recommended.push('message-queue', 'background-workers')
    explanations.push(
      {
        componentId: 'message-queue',
        reason:
          'Async workflows decouple producers from slow/side-effectful work (email, encoding, settlements).',
      },
      {
        componentId: 'background-workers',
        reason:
          'Workers scale independently to drain queues without blocking user-facing request latency.',
      },
    )
    bottlenecks.push(
      'Queue lag and consumer throughput become primary SLIs once work is asynchronous.',
    )
    validationSteps.push(
      'Load-test producers/consumers and measure queue depth under peak write rates.',
    )
  }

  if (profile.consistency === 'strong') {
    recommended.push('sql-database')
    unnecessary.push('eventual-consistency-store')
    explanations.push(
      {
        componentId: 'sql-database',
        reason:
          'Strong consistency / transactional invariants are best modeled with a relational ACID database.',
      },
      {
        componentId: 'eventual-consistency-store',
        reason:
          'An eventually consistent primary store conflicts with the declared strong-consistency requirement.',
      },
    )
    tradeOffs.push(
      'SQL primary with careful schema design beats premature multi-primary NoSQL when invariants matter.',
    )
  } else {
    recommended.push('document-database')
    optional.push('sql-database')
    explanations.push(
      {
        componentId: 'document-database',
        reason:
          'Eventual consistency allows flexible document models and horizontal scaling patterns when invariants are weaker.',
      },
      {
        componentId: 'sql-database',
        reason:
          'Still optional for relational subsets (billing, identity) even when the broader domain is eventually consistent.',
      },
    )
  }

  if (highTraffic || (profile.latencyMs !== undefined && profile.latencyMs <= LOW_LATENCY_MS)) {
    optional.push('redis', 'read-replicas')
    explanations.push(
      {
        componentId: 'redis',
        reason:
          'Repeated cacheable reads and low-latency targets benefit from an in-memory cache (cache-aside).',
      },
      {
        componentId: 'read-replicas',
        reason:
          'Read replicas offload read-heavy traffic from the primary when cache misses still saturate it.',
      },
    )
  }

  if (profile.geo === 'multi') {
    recommended.push('cdn', 'multi-region', 'multi-az')
    explanations.push(
      {
        componentId: 'cdn',
        reason:
          'Multi-region users need edge caching for static assets and reduced cross-ocean latency.',
      },
      {
        componentId: 'multi-region',
        reason:
          'Geo=multi implies regional failover / locality; plan active-passive or active-active deliberately.',
      },
      {
        componentId: 'multi-az',
        reason:
          'Multi-AZ is the minimum high-availability posture inside each region before multi-region complexity.',
      },
    )
    tradeOffs.push(
      'Multi-region adds replication lag, conflict resolution, and higher cost; justify with RPO/RTO and latency SLOs.',
    )
    bottlenecks.push(
      'Cross-region replication lag and conflict handling dominate failure modes in geo-distributed writes.',
    )
  } else {
    optional.push('multi-az')
    unnecessary.push('multi-region')
    explanations.push(
      {
        componentId: 'multi-az',
        reason:
          'Single-region deployments still benefit from Multi-AZ for zone failure tolerance.',
      },
      {
        componentId: 'multi-region',
        reason:
          'Multi-region is unnecessary for a single-region scope and adds operational burden.',
      },
    )
  }

  if (profile.domain?.toLowerCase().includes('stream')) {
    recommended.push('cdn', 'object-storage', 'message-queue')
    explanations.push({
      componentId: 'cdn',
      reason:
        'Streaming domains typically push large media through CDN + object storage with async packaging pipelines.',
    })
  }

  validationSteps.push(
    'Clarify functional vs non-functional requirements and document assumptions with the interviewer.',
    'Recompute capacity (RPS, storage, bandwidth) with agreed DAU and peak multiplier.',
    'Identify the first bottleneck under 2–3× peak and decide what to scale before adding new components.',
    'Review failure modes: dependency outages, duplicate delivery, and data inconsistency windows.',
  )

  // Keep lists disjoint where a component was marked unnecessary but later required.
  const recommendedSet = new Set(recommended)
  const cleanedUnnecessary = unique(unnecessary).filter(
    (id) => !recommendedSet.has(id),
  )
  const cleanedOptional = unique(optional).filter(
    (id) => !recommendedSet.has(id) && !cleanedUnnecessary.includes(id),
  )

  return {
    recommended: unique(recommended),
    optional: cleanedOptional,
    unnecessary: cleanedUnnecessary,
    explanations,
    assumptions,
    tradeOffs: unique(tradeOffs),
    bottlenecks: unique(bottlenecks),
    validationSteps: unique(validationSteps),
  }
}
