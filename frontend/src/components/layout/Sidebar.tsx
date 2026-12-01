import { Progress } from '@/components/ui/Progress'
import { Button } from '@/components/ui/Button'
import { lessons } from '@/data/lessons'
import { useAppStore } from '@/stores/app-store'
import { useLessonStore } from '@/stores/lesson-store'
import { cn } from '@/utils/cn'
import { Check, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const playgroundLinks = [
  { to: '/playground/calculator', label: 'Capacity Calculator' },
  { to: '/playground/blueprint', label: 'Architecture Blueprint' },
  { to: '/playground/matrix', label: 'Decision Matrix' },
  { to: '/playground/builder', label: 'Architecture Builder' },
  { to: '/playground/challenges', label: 'Challenges' },
  { to: '/playground/ai-mentor', label: 'AI Mentor' },
]

export function Sidebar() {
  const mode = useAppStore((s) => s.mode)
  const sidebarOpen = useAppStore((s) => s.sidebarOpen)
  const setSidebarOpen = useAppStore((s) => s.setSidebarOpen)
  const completed = useLessonStore((s) => s.completedModuleIds)
  const progress = lessons.length
    ? Math.round((completed.length / lessons.length) * 100)
    : 0

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-40 bg-black/60 lg:hidden',
          sidebarOpen ? 'block' : 'hidden',
        )}
        onClick={() => setSidebarOpen(false)}
      />
      <aside
        className={cn(
          'app-chrome fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-bg-elevated transition-transform lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3 lg:hidden">
          <p className="font-display text-sm font-semibold">Navegação</p>
          <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
            <X className="size-4" />
          </Button>
        </div>

        <div className="space-y-3 border-b border-border px-4 py-4">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span>Progresso da masterclass</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} label="Progresso das lições" />
        </div>

        <nav className="flex-1 overflow-y-auto px-2 py-3">
          {mode === 'masterclass' ? (
            <ul className="space-y-1">
              {lessons.map((lesson) => {
                const done = completed.includes(lesson.id)
                return (
                  <li key={lesson.id}>
                    <NavLink
                      to={lesson.route ?? `/masterclass/${lesson.id}`}
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-start gap-3 rounded-[var(--radius-sm)] border-l-2 px-3 py-2.5 text-sm transition',
                          isActive
                            ? 'border-primary bg-primary-muted text-text'
                            : 'border-transparent text-text-muted hover:bg-white/5 hover:text-text',
                        )
                      }
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-border text-[10px]">
                        {done ? <Check className="size-3 text-primary" /> : lesson.number}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium leading-snug">{lesson.title}</span>
                        <span className="mt-0.5 block text-xs text-text-subtle">
                          {lesson.durationMinutes} min
                        </span>
                      </span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          ) : (
            <ul className="space-y-1">
              {playgroundLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'block rounded-[var(--radius-sm)] border-l-2 px-3 py-2.5 text-sm transition',
                        isActive
                          ? 'border-primary bg-primary-muted text-text'
                          : 'border-transparent text-text-muted hover:bg-white/5 hover:text-text',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </nav>

        <div className="border-t border-border p-4 text-xs text-text-subtle">
          Princípio: Start simple. Identify bottlenecks. Scale based on requirements.
        </div>
      </aside>
    </>
  )
}
