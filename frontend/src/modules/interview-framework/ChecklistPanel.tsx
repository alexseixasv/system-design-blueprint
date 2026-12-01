import { Button } from '@/components/ui/Button'
import { checklistSorted } from '@/data/checklist'
import type { ChecklistItem } from '@/types/architecture'
import { interviewPhrases } from '@/data/interview-phrases'
import { useLessonStore } from '@/stores/lesson-store'
import { Download } from 'lucide-react'

export function ChecklistPanel() {
  const items: ChecklistItem[] = checklistSorted
  const checked = useLessonStore((s) => s.checklistChecked)
  const toggle = useLessonStore((s) => s.toggleChecklistItem)

  const done = items.filter((item: ChecklistItem) => checked[item.id]).length
  const progress = Math.round((done / items.length) * 100)

  const exportCheatSheet = (format: 'txt' | 'md') => {
    const lines: string[] = []
    if (format === 'md') {
      lines.push('# System Design Interview Cheat Sheet', '')
      lines.push('## Checklist', '')
      for (const item of items) {
        lines.push(`- [${checked[item.id] ? 'x' : ' '}] **${item.label}** — ${item.description}`)
      }
      lines.push('', '## Timing (45 min)', '')
      lines.push(
        '- Requirements 5 · Capacity 5 · API/Data 5 · HLD 10 · Deep Dive 15 · Trade-offs 5',
      )
      lines.push('', '## Useful phrases', '')
      for (const phrase of interviewPhrases.slice(0, 8)) {
        lines.push(`- "${phrase.english}"`)
      }
      lines.push(
        '',
        '## Principle',
        '',
        'Start simple. Identify bottlenecks. Scale based on requirements. Justify every decision.',
      )
    } else {
      lines.push('SYSTEM DESIGN INTERVIEW CHEAT SHEET')
      lines.push('===================================')
      lines.push('')
      for (const item of items) {
        lines.push(`${checked[item.id] ? '[x]' : '[ ]'} ${item.label}`)
        lines.push(`    ${item.description}`)
      }
      lines.push('')
      lines.push('TIMING: Req 5 | Cap 5 | API 5 | HLD 10 | Deep 15 | Tradeoffs 5')
      lines.push('')
      lines.push('PHRASES:')
      for (const phrase of interviewPhrases.slice(0, 8)) {
        lines.push(`- ${phrase.english}`)
      }
      lines.push('')
      lines.push(
        'Principle: Start simple. Identify bottlenecks. Scale based on requirements.',
      )
    }

    const blob = new Blob([lines.join('\n')], {
      type: format === 'md' ? 'text/markdown' : 'text/plain',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `system-design-cheatsheet.${format}`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-text-muted">
          {done}/{items.length} itens ({progress}%)
        </p>
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={() => exportCheatSheet('md')}>
            <Download className="size-4" />
            Export Markdown
          </Button>
          <Button size="sm" variant="secondary" onClick={() => exportCheatSheet('txt')}>
            <Download className="size-4" />
            Export TXT
          </Button>
        </div>
      </div>

      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <label className="panel flex cursor-pointer items-start gap-3 p-3 hover:bg-white/[0.02]">
              <input
                type="checkbox"
                className="mt-1"
                checked={Boolean(checked[item.id])}
                onChange={() => toggle(item.id)}
              />
              <span>
                <span className="block font-medium text-text">{item.label}</span>
                <span className="block text-sm text-text-muted">{item.description}</span>
                <span className="mt-1 block text-[10px] uppercase tracking-wide text-text-subtle">
                  {item.category}
                </span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
