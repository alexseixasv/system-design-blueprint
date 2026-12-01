import { Badge } from '@/components/ui/Badge'
import type { LessonModule } from '@/types/architecture'
import { Clock3 } from 'lucide-react'

/** Compact header kept for playground/legacy embeds. Masterclass uses SlideDeck. */
export function ModuleHeader({ module }: { module: LessonModule }) {
  return (
    <header className="mb-6 space-y-2 border-b border-border pb-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge>Módulo {String(module.number).padStart(2, '0')}</Badge>
        <span className="inline-flex items-center gap-1 text-xs text-text-subtle">
          <Clock3 className="size-3.5" />
          {module.durationMinutes} min
        </span>
      </div>
      <h1 className="font-display text-2xl font-semibold tracking-tight">{module.title}</h1>
      <p className="text-sm text-text-muted">{module.summary}</p>
    </header>
  )
}
