import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { getComponentById } from '@/data/components'
import {
  ARCHITECTURE_CATEGORY_LABELS,
  ARCHITECTURE_LAYER_LABELS,
} from '@/types/architecture'
import { X } from 'lucide-react'

export function ComponentDetailPanel({
  componentId,
  onClose,
}: {
  componentId: string | null
  onClose: () => void
}) {
  if (!componentId) return null
  const component = getComponentById(componentId)

  if (!component) {
    return (
      <aside className="panel flex w-full max-w-md flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-semibold">Componente</h3>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Fechar">
            <X className="size-4" />
          </Button>
        </div>
        <p className="text-sm text-text-muted">
          ID <code className="text-primary">{componentId}</code> não encontrado na knowledge
          base.
        </p>
      </aside>
    )
  }

  return (
    <aside className="panel flex max-h-[70vh] w-full max-w-md flex-col gap-4 overflow-y-auto p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <Badge>{ARCHITECTURE_CATEGORY_LABELS[component.category]}</Badge>
            <span className="text-xs text-text-subtle">
              Layer {component.layer}: {ARCHITECTURE_LAYER_LABELS[component.layer]}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold">{component.name}</h3>
          <p className="text-sm text-text-muted">{component.summary}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} aria-label="Fechar">
          <X className="size-4" />
        </Button>
      </div>

      <Section title="Problema que resolve" items={[component.problemSolved]} />
      <Section title="When to use" items={component.whenToUse} />
      <Section title="When not to use" items={component.whenNotToUse} />
      <Section title="Advantages" items={component.advantages} />
      <Section title="Disadvantages" items={component.disadvantages} />
      <Section title="Alternatives" items={component.alternatives} />
      <Section title="Interview questions" items={component.interviewQuestions} />

      {component.cloudEquivalents ? (
        <div>
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-subtle">
            Cloud equivalents
          </h4>
          <ul className="space-y-1 text-sm text-text-muted">
            {component.cloudEquivalents.aws ? <li>AWS: {component.cloudEquivalents.aws}</li> : null}
            {component.cloudEquivalents.azure ? (
              <li>Azure: {component.cloudEquivalents.azure}</li>
            ) : null}
            {component.cloudEquivalents.gcp ? <li>GCP: {component.cloudEquivalents.gcp}</li> : null}
          </ul>
        </div>
      ) : null}
    </aside>
  )
}

function Section({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <div>
      <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-subtle">
        {title}
      </h4>
      <ul className="list-disc space-y-1 pl-4 text-sm text-text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
