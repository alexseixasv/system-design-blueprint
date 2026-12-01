import fs from 'node:fs'

function idsIn(file) {
  const text = fs.readFileSync(new URL(`./${file}`, import.meta.url), 'utf8')
  return [...text.matchAll(/^\s+id:\s*['"]([^'"]+)['"]/gm)].map((m) => m[1])
}

const componentIds = idsIn('components.ts')
const req =
  'dns,cdn,waf,load-balancer,api-gateway,reverse-proxy,rate-limiter,authentication,authorization,monolith,modular-monolith,microservices,serverless-functions,containers,auto-scaling,redis,distributed-cache,cache-aside,sql-database,document-database,key-value-database,wide-column-database,graph-database,time-series-database,vector-database,read-replicas,sharding,partitioning,object-storage,search-engine,message-queue,event-streaming,pub-sub,background-workers,websockets,sse,circuit-breaker,retry-with-backoff,idempotency,saga,transactional-outbox,dead-letter-queue,distributed-tracing,metrics,logging,backups,multi-az,multi-region,disaster-recovery,llm-gateway,embedding-service,web-client,mobile-client,application-server,observability'.split(
    ',',
  )
const set = new Set(componentIds)

const chText = fs.readFileSync(new URL('./challenges.ts', import.meta.url), 'utf8')
const paText = fs.readFileSync(new URL('./predefined-architectures.ts', import.meta.url), 'utf8')
const archNames = [...paText.matchAll(/^\s+name:\s*['"]([^'"]+)['"]/gm)].map((m) => m[1])

console.log(
  JSON.stringify(
    {
      components: componentIds.length,
      missing: req.filter((x) => !set.has(x)),
      decisionMatrix: idsIn('decision-matrix.ts').length,
      challenges: idsIn('challenges.ts').filter((id) =>
        [
          'url-shortener',
          'ecommerce',
          'messaging',
          'video-streaming',
          'ride-sharing',
          'banking-payments',
          'notification-system',
          'distributed-rate-limiter',
          'social-feed',
          'rag-platform',
        ].includes(id),
      ).length,
      ecommerceRounds: [...chText.matchAll(/roundNumber:/g)].length,
      interviewPhrases: idsIn('interview-phrases.ts').length,
      checklistItems: idsIn('checklist.ts').length,
      calculatorScenarios: idsIn('calculator-scenarios.ts').length,
      predefinedArchitectureNames: archNames,
      interviewerQuestions: idsIn('interviewer-questions.ts').length,
    },
    null,
    2,
  ),
)
