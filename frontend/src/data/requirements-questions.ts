/** English interview questions with Portuguese coaching notes for the wizard. */
export interface RequirementsQuestion {
  id: string
  step: number
  english: string
  portugueseHelp: string
  field:
    | 'problemStatement'
    | 'functionalRequirements'
    | 'dailyActiveUsers'
    | 'requestsPerUser'
    | 'readWriteRatio'
    | 'peakMultiplier'
    | 'latencyMs'
    | 'availabilityTarget'
    | 'consistency'
    | 'geographicDistribution'
    | 'realtime'
    | 'asyncProcessing'
    | 'fileStorage'
    | 'search'
    | 'assumptions'
    | 'securityNotes'
}

export const requirementsQuestions: RequirementsQuestion[] = [
  {
    id: 'q-problem',
    step: 0,
    english: 'What problem are we solving for the user?',
    portugueseHelp: 'Peça o problema de negócio em uma frase antes de listar features.',
    field: 'problemStatement',
  },
  {
    id: 'q-functional',
    step: 0,
    english: 'What are the core functional requirements?',
    portugueseHelp: 'Liste 3–5 fluxos essenciais; deixe o resto fora de escopo.',
    field: 'functionalRequirements',
  },
  {
    id: 'q-dau',
    step: 1,
    english: 'What is the expected daily active users (DAU)?',
    portugueseHelp: 'Ordem de grandeza basta; documente a assumption se o interviewer não der número.',
    field: 'dailyActiveUsers',
  },
  {
    id: 'q-rpu',
    step: 1,
    english: 'Roughly how many requests does each user generate per day?',
    portugueseHelp: 'Ajuda a derivar RPS médio sem inventar precisão falsa.',
    field: 'requestsPerUser',
  },
  {
    id: 'q-rw',
    step: 1,
    english: 'What is the approximate read/write ratio?',
    portugueseHelp: 'Read-heavy muda cache; write-heavy muda filas e DB.',
    field: 'readWriteRatio',
  },
  {
    id: 'q-peak',
    step: 1,
    english: 'What peak multiplier should we plan for?',
    portugueseHelp: 'Black Friday / launches — típico 3× a 10×+.',
    field: 'peakMultiplier',
  },
  {
    id: 'q-latency',
    step: 2,
    english: 'What latency target matters for the critical path?',
    portugueseHelp: 'P95/P99 do fluxo que o usuário sente.',
    field: 'latencyMs',
  },
  {
    id: 'q-avail',
    step: 2,
    english: 'What availability target are we aiming for?',
    portugueseHelp: 'Traduza 99.9% em downtime permitido — impressiona e ancora HA.',
    field: 'availabilityTarget',
  },
  {
    id: 'q-consistency',
    step: 2,
    english: 'Do we need strong consistency or is eventual consistency acceptable?',
    portugueseHelp: 'Separe por use case: pagamentos ≠ contador de likes.',
    field: 'consistency',
  },
  {
    id: 'q-geo',
    step: 2,
    english: 'Is this single-region or multi-region?',
    portugueseHelp: 'Geo implica CDN, replicação e RPO/RTO.',
    field: 'geographicDistribution',
  },
  {
    id: 'q-realtime',
    step: 3,
    english: 'Do we need realtime / push updates?',
    portugueseHelp: 'Se sim, WebSockets/SSE entram na conversa.',
    field: 'realtime',
  },
  {
    id: 'q-async',
    step: 3,
    english: 'Is asynchronous processing acceptable for some workflows?',
    portugueseHelp: 'Emails, encoding, settlements — tire do request path.',
    field: 'asyncProcessing',
  },
  {
    id: 'q-files',
    step: 3,
    english: 'Do we store large files or media?',
    portugueseHelp: 'Se sim, object storage + CDN; não meta blob no SQL.',
    field: 'fileStorage',
  },
  {
    id: 'q-search',
    step: 3,
    english: 'Do we need full-text or semantic search?',
    portugueseHelp: 'Search engine / vector DB só com requisito real.',
    field: 'search',
  },
  {
    id: 'q-assumptions',
    step: 4,
    english: 'What assumptions should we document?',
    portugueseHelp: 'Feche o wizard listando hypotheses explícitas.',
    field: 'assumptions',
  },
  {
    id: 'q-security',
    step: 4,
    english: 'Any security or regulatory constraints?',
    portugueseHelp: 'PII, PCI, retenção — constraints mudam o design.',
    field: 'securityNotes',
  },
]

export const wizardSteps = [
  { id: 'problem', title: 'Problema e escopo', description: 'Clarifique o quê antes do como.' },
  { id: 'capacity', title: 'Escala e tráfego', description: 'DAU, RPS e picos.' },
  { id: 'nfr', title: 'Qualidades', description: 'Latência, disponibilidade, consistência, geo.' },
  { id: 'capabilities', title: 'Capacidades', description: 'Realtime, async, files, search.' },
  { id: 'constraints', title: 'Assumptions e constraints', description: 'Feche hipóteses e riscos.' },
] as const
