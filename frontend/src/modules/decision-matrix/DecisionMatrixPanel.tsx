import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { decisionMatrix } from '@/data/decision-matrix'
import { cn } from '@/utils/cn'
import { ChevronDown } from 'lucide-react'
import { useMemo, useState } from 'react'

export function DecisionMatrixPanel() {
  const [query, setQuery] = useState('')
  const [techFilter, setTechFilter] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)

  const technologies = useMemo(() => {
    const set = new Set<string>()
    for (const row of decisionMatrix) {
      for (const tech of row.technologies) set.add(tech)
    }
    return [...set].sort()
  }, [])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return decisionMatrix.filter((row) => {
      const matchesQuery =
        !q ||
        row.problem.toLowerCase().includes(q) ||
        row.solution.toLowerCase().includes(q) ||
        row.whyItHelps.toLowerCase().includes(q) ||
        row.technologies.some((t) => t.toLowerCase().includes(q))
      const matchesTech =
        !techFilter || row.technologies.some((t) => t.toLowerCase() === techFilter.toLowerCase())
      return matchesQuery && matchesTech
    })
  }, [query, techFilter])

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          placeholder="Buscar problema, solução ou tecnologia…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar na decision matrix"
        />
        <select
          className="rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-3 py-2 text-sm"
          value={techFilter}
          onChange={(e) => setTechFilter(e.target.value)}
          aria-label="Filtrar por tecnologia"
        >
          <option value="">Todas as tecnologias</option>
          {technologies.map((tech) => (
            <option key={tech} value={tech}>
              {tech}
            </option>
          ))}
        </select>
      </div>

      <p className="text-xs text-text-subtle">
        {rows.length} linha(s) — use como mapa problema → solução candidata, nunca como dogma.
      </p>

      <ul className="space-y-2">
        {rows.map((row) => {
          const open = openId === row.id
          return (
            <li key={row.id} className="panel overflow-hidden">
              <button
                type="button"
                className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-white/5"
                onClick={() => setOpenId(open ? null : row.id)}
                aria-expanded={open}
              >
                <ChevronDown
                  className={cn('mt-0.5 size-4 shrink-0 transition', open && 'rotate-180')}
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="font-medium text-text">{row.problem}</p>
                  <p className="text-sm text-text-muted">{row.solution}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {row.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} className="bg-bg-surface text-[10px] text-text normal-case">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </button>
              {open ? (
                <div className="space-y-3 border-t border-border px-4 py-3 text-sm text-text-muted">
                  <p>
                    <span className="font-semibold text-text">Por que ajuda: </span>
                    {row.whyItHelps}
                  </p>
                  <List title="Preconditions" items={row.preconditions} />
                  <List title="When not to use" items={row.whenNotToUse} />
                  <List title="Trade-offs" items={row.tradeOffs} />
                  <List title="Failure modes" items={row.failureModes} />
                  <List title="Alternatives" items={row.alternatives} />
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-text-subtle">{title}</p>
      <ul className="list-disc space-y-0.5 pl-4">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
