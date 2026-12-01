export type ArchitectureCategory =
  | 'clients'
  | 'networking'
  | 'security'
  | 'compute'
  | 'apis'
  | 'communication'
  | 'caching'
  | 'databases'
  | 'storage'
  | 'observability'
  | 'infrastructure'
  | 'ai'

export type ArchitectureLayer = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

export interface CloudEquivalents {
  aws?: string
  azure?: string
  gcp?: string
}

export interface ArchitectureComponent {
  id: string
  name: string
  category: ArchitectureCategory
  layer: ArchitectureLayer
  summary: string
  problemSolved: string
  whenToUse: string[]
  whenNotToUse: string[]
  advantages: string[]
  disadvantages: string[]
  alternatives: string[]
  interviewQuestions: string[]
  cloudEquivalents?: CloudEquivalents
  tags: string[]
}

export interface DecisionMatrixRow {
  id: string
  problem: string
  solution: string
  whyItHelps: string
  preconditions: string[]
  whenNotToUse: string[]
  tradeOffs: string[]
  failureModes: string[]
  alternatives: string[]
  technologies: string[]
}

export type ChallengeDifficulty =
  | 'junior'
  | 'mid'
  | 'senior'
  | 'staff'
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert'

export interface Challenge {
  id: string
  name?: string
  title?: string
  difficulty: ChallengeDifficulty
  problemStatement: string
  businessContext: string
  functionalRequirements: string[]
  nonFunctionalRequirements: string[]
  capacityAssumptions: string[]
  interviewerQuestions: string[]
  progressiveConstraints: string[]
  expectedConsiderations: string[]
  commonMistakes: string[]
  tradeOffs: string[]
  tags?: string[]
  rounds?: ChallengeRound[]
}

export interface ChallengeRound {
  id?: string
  round?: number
  roundNumber?: number
  title: string
  description?: string
  dauLabel?: string
  narrative?: string
  constraints?: string[]
  newRequirements?: string[]
  capacityHint?: string
  capacityHints?: string[]
  expectedEvolutions?: string[]
  interviewerPrompts?: string[]
  commonMistakes?: string[]
}

export interface ProgressiveChallengeSeries {
  id: string
  challengeId: string
  name: string
  description: string
  rounds: ChallengeRound[]
}

export interface LessonSection {
  title: string
  content: string
}

/** PowerPoint-style teaching slide for live masterclass. */
export interface LessonSlide {
  title: string
  /** Short bullets for the projector (max ~5). */
  bullets: string[]
  /** Optional English phrase to say out loud. */
  say?: string
  /** Debate prompt for the instructor. */
  debate?: string
  /** When set, the UI renders the interactive lab for this module. */
  lab?:
    | 'blueprint'
    | 'requirements'
    | 'calculator'
    | 'matrix'
    | 'builder'
    | 'challenges'
    | 'interview'
    | 'checklist'
}

export interface LessonModule {
  id: string
  number: number
  title: string
  durationMinutes: number
  summary: string
  learningObjectives: string[]
  instructorNotes: string[]
  /** Optional explicit route; UI falls back to `/masterclass/${id}`. */
  route?: string
  /** Legacy long-form sections (kept for compatibility; prefer slides). */
  sections?: LessonSection[]
  /** Preferred teaching format for live class. */
  slides: LessonSlide[]
}

export interface RequirementsProfile {
  problemStatement: string
  functionalRequirements: string[]
  assumptions: string[]
  dailyActiveUsers: number
  requestsPerUser: number
  readWriteRatio: { read: number; write: number }
  peakMultiplier: number
  latencyMs: number
  availabilityTarget: number
  consistency: 'strong' | 'eventual'
  durability: 'standard' | 'high' | 'low' | 'medium'
  dataAccessPattern: 'read-heavy' | 'write-heavy' | 'balanced'
  geographicDistribution: 'single-region' | 'multi-region'
  realtime: boolean
  asyncProcessing: boolean
  fileStorage: boolean
  search: boolean
  securityNotes: string
  regulatoryNotes: string
  budgetNotes: string
}

export interface InterviewPhrase {
  id: string
  english: string
  portugueseExplanation: string
  phase: string
  tags?: string[]
}

export interface ChecklistItem {
  id: string
  label: string
  description: string
  category?: string
  order?: number
}

export interface ArchitectureNodeData {
  componentId: string
  label: string
  category: ArchitectureCategory
  [key: string]: unknown
}

export interface PredefinedArchitecture {
  id: string
  name: string
  description: string
  nodes: Array<{
    id: string
    type: 'architectureNode'
    position: { x: number; y: number }
    data: ArchitectureNodeData
  }>
  edges: Array<{
    id: string
    source: string
    target: string
    label?: string
    animated?: boolean
  }>
}

export const LAYER_LABELS: Record<ArchitectureLayer, string> = {
  1: 'Client Layer',
  2: 'Edge and Network Layer',
  3: 'API and Access Layer',
  4: 'Application Layer',
  5: 'Communication Layer',
  6: 'Performance Layer',
  7: 'Data and Storage Layer',
  8: 'Infrastructure and Reliability Layer',
}

export const ARCHITECTURE_LAYER_LABELS = LAYER_LABELS

export const ARCHITECTURE_CATEGORY_LABELS: Record<ArchitectureCategory, string> = {
  clients: 'Clients',
  networking: 'Networking',
  security: 'Security',
  compute: 'Compute',
  apis: 'APIs',
  communication: 'Communication',
  caching: 'Caching',
  databases: 'Databases',
  storage: 'Storage',
  observability: 'Observability',
  infrastructure: 'Infrastructure',
  ai: 'Artificial Intelligence',
}

export const CATEGORY_COLORS: Record<ArchitectureCategory, string> = {
  clients: '#7dd3fc',
  networking: '#a78bfa',
  security: '#f87171',
  compute: '#44d62c',
  apis: '#60a5fa',
  communication: '#fbbf24',
  caching: '#fb923c',
  databases: '#34d399',
  storage: '#c084fc',
  observability: '#94a3b8',
  infrastructure: '#e2e8f0',
  ai: '#f472b6',
}
