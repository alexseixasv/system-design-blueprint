import { Badge } from '@/components/ui/Badge'
import { interviewPhrases } from '@/data/interview-phrases'
import { useMemo, useState } from 'react'

const agenda = [
  { phase: 'Requirements Gathering', minutes: 5 },
  { phase: 'Capacity Estimation', minutes: 5 },
  { phase: 'API and Data Modeling', minutes: 5 },
  { phase: 'High-Level Design', minutes: 10 },
  { phase: 'Deep Dive and Scaling', minutes: 15 },
  { phase: 'Trade-offs and Conclusion', minutes: 5 },
] as const

const phaseFilters = [
  'all',
  'requirements',
  'capacity',
  'api-data',
  'high-level',
  'deep-dive',
  'trade-offs',
  'general',
] as const

export function InterviewFrameworkPanel() {
  const [phase, setPhase] = useState<(typeof phaseFilters)[number]>('all')

  const phrases = useMemo(() => {
    if (phase === 'all') return interviewPhrases
    return interviewPhrases.filter((p) => p.phase === phase)
  }, [phase])

  return (
    <div className="space-y-6">
      <div className="panel p-4">
        <h3 className="mb-3 font-display text-sm font-semibold">Agenda de 45 minutos</h3>
        <ol className="space-y-2">
          {agenda.map((item) => (
            <li
              key={item.phase}
              className="flex items-center justify-between gap-3 border-b border-border/60 py-2 text-sm last:border-0"
            >
              <span>{item.phase}</span>
              <Badge className="normal-case">{item.minutes} min</Badge>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-text-subtle">
          Se o tempo apertar, proteja requirements + high-level + um deep dive.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {phaseFilters.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setPhase(value)}
              className={
                phase === value
                  ? 'rounded-[var(--radius-sm)] bg-primary px-2.5 py-1 text-xs font-semibold text-[#0b0b0b]'
                  : 'rounded-[var(--radius-sm)] border border-border px-2.5 py-1 text-xs text-text-muted hover:bg-white/5'
              }
            >
              {value}
            </button>
          ))}
        </div>

        <ul className="space-y-3">
          {phrases.map((phrase) => (
            <li key={phrase.id} className="panel space-y-2 p-4">
              <Badge className="normal-case">{phrase.phase}</Badge>
              <p className="font-medium text-text">&ldquo;{phrase.english}&rdquo;</p>
              <p className="text-sm text-text-muted">{phrase.portugueseExplanation}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
