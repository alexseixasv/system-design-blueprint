import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Textarea } from '@/components/ui/Textarea'
import { interviewerQuestions } from '@/data/interviewer-questions'
import { useAiStatus } from '@/hooks/useAiStatus'

const challengeHintLevels: Record<string, string[]> = {
  'url-shortener': [
    'Comece pelo mapping short→long e pelo hot path de redirect.',
    'Separe analytics do redirect path (async).',
    'Considere cache/edge para códigos populares.',
  ],
  ecommerce: [
    'Separe catálogo (read-heavy) de checkout (consistency-critical).',
    'Idempotência e reserva de estoque importam sob retry.',
    'Filas ajudam em spikes; não substituem invariantes ACID.',
  ],
}
import {
  evaluateArchitecture,
  requestHint,
  simulateInterviewer,
  stressTestArchitecture,
  type ArchitectureEvaluation,
} from '@/services/ai'
import { useArchitectureStore } from '@/stores/architecture-store'
import { useChallengeStore } from '@/stores/challenge-store'
import { useRequirementsStore } from '@/stores/requirements-store'
import { evaluateArchitectureDeterministic } from '@/utils/deterministic-eval'
import { toDecisionProfile } from '@/utils/requirements-mapper'
import { useState } from 'react'

type MentorResult =
  | { source: 'ai'; kind: string; payload: unknown }
  | { source: 'deterministic'; kind: string; payload: unknown }

export function AiMentorPanel(_props: { compact?: boolean } = {}) {
  const { status, label, data } = useAiStatus()
  const nodes = useArchitectureStore((s) => s.nodes)
  const edges = useArchitectureStore((s) => s.edges)
  const requirements = useRequirementsStore((s) => s.requirements)
  const challengeId = useChallengeStore((s) => s.currentChallengeId)
  const addEvaluation = useChallengeStore((s) => s.addEvaluation)

  const [context, setContext] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<MentorResult | null>(null)

  const aiOnline = status === 'enabled' && Boolean(data?.enabled)

  const runDeterministicEval = () => {
    const evalResult = evaluateArchitectureDeterministic({
      nodes,
      edges,
      decisionProfile: toDecisionProfile(requirements),
      challengeHints: challengeId ? challengeHintLevels[challengeId] : [],
    })
    setResult({ source: 'deterministic', kind: 'evaluate', payload: evalResult })
    addEvaluation({
      id: crypto.randomUUID(),
      challengeId: challengeId ?? 'ad-hoc',
      summary: evalResult.summary,
      overallScore: evalResult.overallScore,
      at: new Date().toISOString(),
      source: 'deterministic',
    })
  }

  const runDeterministicHint = () => {
    const hints = challengeId ? challengeHintLevels[challengeId] : []
    const hint =
      hints[0] ??
      'Comece simples: cliente → API → datastore. Justifique cada componente adicional com um bottleneck.'
    setResult({
      source: 'deterministic',
      kind: 'hint',
      payload: { hint, level: 1, note: 'Dica pré-definida (offline).' },
    })
  }

  const runDeterministicStress = () => {
    setResult({
      source: 'deterministic',
      kind: 'stress',
      payload: {
        scenarios: [
          '3× peak RPS no caminho crítico de escrita',
          'Dependência de pagamento com timeout de 5s',
          'Cache cold start após deploy',
          'Perda de uma AZ no primary database',
          'Replay de webhooks duplicados',
        ],
      },
    })
  }

  const runDeterministicInterviewer = () => {
    setResult({
      source: 'deterministic',
      kind: 'interviewer',
      payload: {
        questions: interviewerQuestions.slice(0, 8).map((q) => q.english),
      },
    })
  }

  const withAi = async (kind: string, fn: () => Promise<unknown>, fallback: () => void) => {
    setBusy(true)
    setError(null)
    try {
      if (!aiOnline) {
        fallback()
        return
      }
      const payload = await fn()
      setResult({ source: 'ai', kind, payload })
      if (kind === 'evaluate') {
        const evaluation = payload as ArchitectureEvaluation
        addEvaluation({
          id: crypto.randomUUID(),
          challengeId: challengeId ?? 'ad-hoc',
          summary: evaluation.summary,
          overallScore: evaluation.overallScore,
          at: new Date().toISOString(),
          source: 'ai',
        })
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? `${err.message} — usando fallback determinístico.`
          : 'Falha na IA — usando fallback determinístico.',
      )
      fallback()
    } finally {
      setBusy(false)
    }
  }

  const graphPayload = {
    nodes,
    edges,
    requirements,
    challengeId,
    notes: context,
  }

  return (
    <div className="space-y-5">
      <div className="panel flex flex-wrap items-center gap-3 p-4">
        <Badge className={aiOnline ? undefined : 'bg-bg-surface text-text normal-case'}>
          {aiOnline ? 'AI online' : 'AI offline'}
        </Badge>
        <p className="text-sm text-text-muted">{label}</p>
        {!aiOnline ? (
          <p className="w-full text-xs text-warning">
            Mentoria por IA indisponível. Checks determinísticos e dicas pré-definidas
            permanecem ativos — nada será inventado como se fosse IA.
          </p>
        ) : null}
      </div>

      <label className="block space-y-1 text-sm">
        <span className="text-text-muted">Contexto adicional (opcional)</span>
        <Textarea
          value={context}
          onChange={(e) => setContext(e.target.value)}
          placeholder="Ex.: foco no write path do checkout, Black Friday, multi-region…"
        />
      </label>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="primary"
          disabled={busy}
          onClick={() =>
            void withAi(
              'evaluate',
              () => evaluateArchitecture(graphPayload),
              runDeterministicEval,
            )
          }
        >
          Avaliar arquitetura
        </Button>
        <Button
          disabled={busy}
          onClick={() =>
            void withAi('hint', () => requestHint(graphPayload), runDeterministicHint)
          }
        >
          Pedir dica
        </Button>
        <Button
          disabled={busy}
          onClick={() =>
            void withAi(
              'stress',
              () => stressTestArchitecture(graphPayload),
              runDeterministicStress,
            )
          }
        >
          Stress scenarios
        </Button>
        <Button
          disabled={busy}
          onClick={() =>
            void withAi(
              'interviewer',
              () => simulateInterviewer(graphPayload),
              runDeterministicInterviewer,
            )
          }
        >
          Simular interviewer
        </Button>
      </div>

      {error ? <p className="text-sm text-warning">{error}</p> : null}

      {result ? (
        <div className="panel space-y-3 p-4">
          <div className="flex items-center gap-2">
            <Badge className="normal-case">
              {result.source === 'ai' ? 'Fonte: AI' : 'Fonte: determinística'}
            </Badge>
            <span className="text-xs uppercase tracking-wide text-text-subtle">{result.kind}</span>
          </div>
          <ResultView result={result} />
        </div>
      ) : null}
    </div>
  )
}

function ResultView({ result }: { result: MentorResult }) {
  const payload = result.payload as Record<string, unknown>

  if (result.kind === 'evaluate' && payload && typeof payload === 'object') {
    const score = payload.overallScore
    const summary = payload.summary
    const strengths = payload.strengths as string[] | undefined
    const criticalIssues = payload.criticalIssues as string[] | undefined
    const improvements = payload.improvements as string[] | undefined
    return (
      <div className="space-y-3 text-sm text-text-muted">
        {typeof score === 'number' ? (
          <p className="font-display text-2xl font-semibold text-text">{score}/100</p>
        ) : null}
        {typeof summary === 'string' ? <p>{summary}</p> : null}
        {strengths?.length ? <Bullet title="Strengths" items={strengths} /> : null}
        {criticalIssues?.length ? <Bullet title="Critical issues" items={criticalIssues} /> : null}
        {improvements?.length ? <Bullet title="Improvements" items={improvements} /> : null}
      </div>
    )
  }

  if (result.kind === 'hint' && typeof payload.hint === 'string') {
    return <p className="text-sm text-text-muted">{payload.hint}</p>
  }

  if (result.kind === 'stress' || result.kind === 'interviewer') {
    const list = (payload.scenarios ?? payload.questions) as string[] | undefined
    if (list?.length) return <Bullet title="Itens" items={list} />
  }

  return (
    <pre className="overflow-x-auto rounded bg-black/30 p-3 font-mono text-xs text-text-muted">
      {JSON.stringify(result.payload, null, 2)}
    </pre>
  )
}

function Bullet({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="mb-1 text-xs font-semibold uppercase text-text-subtle">{title}</p>
      <ul className="list-disc space-y-1 pl-4">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
