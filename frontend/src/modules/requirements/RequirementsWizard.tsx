import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Progress } from '@/components/ui/Progress'
import { Textarea } from '@/components/ui/Textarea'
import { requirementsQuestions, wizardSteps } from '@/data/requirements-questions'
import { useRequirementsStore } from '@/stores/requirements-store'
import { cn } from '@/utils/cn'
import { useMemo, useState } from 'react'

export function RequirementsWizard() {
  const requirements = useRequirementsStore((s) => s.requirements)
  const setRequirements = useRequirementsStore((s) => s.setRequirements)
  const resetRequirements = useRequirementsStore((s) => s.resetRequirements)
  const [step, setStep] = useState(0)

  const stepQuestions = useMemo(
    () => requirementsQuestions.filter((q) => q.step === step),
    [step],
  )

  const progress = Math.round(((step + 1) / wizardSteps.length) * 100)

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-text-muted">
          <span>
            Passo {step + 1} de {wizardSteps.length}: {wizardSteps[step].title}
          </span>
          <span>{progress}%</span>
        </div>
        <Progress value={progress} label="Progresso do wizard" />
        <p className="text-sm text-text-subtle">{wizardSteps[step].description}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {wizardSteps.map((s, index) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStep(index)}
            className={cn(
              'rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs transition',
              index === step
                ? 'border-primary bg-primary-muted text-text'
                : 'border-border text-text-muted hover:bg-white/5',
            )}
          >
            {index + 1}. {s.title}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {stepQuestions.map((q) => (
          <div key={q.id} className="panel space-y-2 p-4">
            <p className="font-medium text-text">{q.english}</p>
            <p className="text-xs text-text-subtle">{q.portugueseHelp}</p>
            <Field
              field={q.field}
              requirements={requirements}
              setRequirements={setRequirements}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="secondary"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          Anterior
        </Button>
        <Button
          variant="primary"
          disabled={step >= wizardSteps.length - 1}
          onClick={() => setStep((s) => Math.min(wizardSteps.length - 1, s + 1))}
        >
          Próximo
        </Button>
        <Button variant="ghost" onClick={resetRequirements}>
          Resetar requirements
        </Button>
      </div>
    </div>
  )
}

function Field({
  field,
  requirements,
  setRequirements,
}: {
  field: (typeof requirementsQuestions)[number]['field']
  requirements: ReturnType<typeof useRequirementsStore.getState>['requirements']
  setRequirements: (patch: Partial<typeof requirements>) => void
}) {
  switch (field) {
    case 'problemStatement':
    case 'securityNotes':
      return (
        <Textarea
          value={requirements[field]}
          onChange={(e) => setRequirements({ [field]: e.target.value })}
        />
      )
    case 'functionalRequirements':
    case 'assumptions':
      return (
        <Textarea
          value={requirements[field].join('\n')}
          placeholder="Um item por linha"
          onChange={(e) =>
            setRequirements({
              [field]: e.target.value
                .split('\n')
                .map((line) => line.trim())
                .filter(Boolean),
            })
          }
        />
      )
    case 'dailyActiveUsers':
    case 'requestsPerUser':
    case 'peakMultiplier':
    case 'latencyMs':
      return (
        <Input
          type="number"
          value={requirements[field]}
          onChange={(e) => setRequirements({ [field]: Number(e.target.value) })}
        />
      )
    case 'availabilityTarget':
      return (
        <Input
          type="number"
          step="0.0001"
          min={0}
          max={1}
          value={requirements.availabilityTarget}
          onChange={(e) => setRequirements({ availabilityTarget: Number(e.target.value) })}
        />
      )
    case 'readWriteRatio':
      return (
        <div className="flex gap-3">
          <label className="flex-1 space-y-1 text-xs">
            Read %
            <Input
              type="number"
              value={requirements.readWriteRatio.read}
              onChange={(e) => {
                const read = Number(e.target.value)
                setRequirements({ readWriteRatio: { read, write: 100 - read } })
              }}
            />
          </label>
          <label className="flex-1 space-y-1 text-xs">
            Write %
            <Input
              type="number"
              value={requirements.readWriteRatio.write}
              onChange={(e) => {
                const write = Number(e.target.value)
                setRequirements({ readWriteRatio: { read: 100 - write, write } })
              }}
            />
          </label>
        </div>
      )
    case 'consistency':
      return (
        <select
          className="w-full rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-3 py-2 text-sm"
          value={requirements.consistency}
          onChange={(e) =>
            setRequirements({ consistency: e.target.value as 'strong' | 'eventual' })
          }
        >
          <option value="strong">Strong</option>
          <option value="eventual">Eventual</option>
        </select>
      )
    case 'geographicDistribution':
      return (
        <select
          className="w-full rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-3 py-2 text-sm"
          value={requirements.geographicDistribution}
          onChange={(e) =>
            setRequirements({
              geographicDistribution: e.target.value as 'single-region' | 'multi-region',
            })
          }
        >
          <option value="single-region">Single-region</option>
          <option value="multi-region">Multi-region</option>
        </select>
      )
    case 'realtime':
    case 'asyncProcessing':
    case 'fileStorage':
    case 'search':
      return (
        <label className="flex items-center gap-2 text-sm text-text-muted">
          <input
            type="checkbox"
            checked={requirements[field]}
            onChange={(e) => setRequirements({ [field]: e.target.checked })}
          />
          Sim
        </label>
      )
    default:
      return null
  }
}
