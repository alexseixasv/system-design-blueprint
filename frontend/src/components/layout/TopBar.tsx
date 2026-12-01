import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useAiStatus } from '@/hooks/useAiStatus'
import { useAppStore } from '@/stores/app-store'
import { cn } from '@/utils/cn'
import {
  BrainCircuit,
  Menu,
  Presentation,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

export function TopBar({ onResetLocal }: { onResetLocal?: () => void }) {
  const navigate = useNavigate()
  const mode = useAppStore((s) => s.mode)
  const setMode = useAppStore((s) => s.setMode)
  const presentationMode = useAppStore((s) => s.presentationMode)
  const togglePresentationMode = useAppStore((s) => s.togglePresentationMode)
  const setSidebarOpen = useAppStore((s) => s.setSidebarOpen)
  const { status, label } = useAiStatus()

  return (
    <header className="app-chrome sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="flex h-14 items-center gap-3 px-4 lg:px-6">
        <Button
          variant="ghost"
          size="sm"
          className="lg:hidden"
          aria-label="Abrir navegação"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="size-4" />
        </Button>

        <Link to="/" className="min-w-0">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" aria-hidden />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold tracking-tight">
                System Design Blueprint
              </p>
              <p className="hidden truncate text-xs text-text-subtle sm:block">
                From Requirements to Architecture
              </p>
            </div>
          </div>
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden rounded-[var(--radius-sm)] border border-border p-0.5 sm:flex">
            <button
              type="button"
              className={cn(
                'rounded-[calc(var(--radius-sm)-2px)] px-3 py-1.5 text-xs font-medium transition',
                mode === 'masterclass'
                  ? 'bg-primary text-[#0b0b0b]'
                  : 'text-text-muted hover:text-text',
              )}
              onClick={() => {
                setMode('masterclass')
                navigate('/masterclass/module-01')
              }}
            >
              Masterclass
            </button>
            <button
              type="button"
              className={cn(
                'rounded-[calc(var(--radius-sm)-2px)] px-3 py-1.5 text-xs font-medium transition',
                mode === 'playground'
                  ? 'bg-primary text-[#0b0b0b]'
                  : 'text-text-muted hover:text-text',
              )}
              onClick={() => {
                setMode('playground')
                navigate('/playground/calculator')
              }}
            >
              Playground
            </button>
          </div>

          <div
            className="hidden items-center gap-1.5 rounded-[var(--radius-sm)] border border-border px-2.5 py-1.5 text-xs text-text-muted md:flex"
            title={label}
          >
            <BrainCircuit className="size-3.5" />
            <span
              className={cn(
                'size-1.5 rounded-full',
                status === 'enabled' && 'bg-primary',
                status === 'disabled' && 'bg-text-subtle',
                status === 'error' && 'bg-danger',
                status === 'loading' && 'bg-warning animate-pulse',
              )}
            />
            AI {status === 'enabled' ? 'on' : 'offline'}
          </div>

          <Button
            variant={presentationMode ? 'primary' : 'ghost'}
            size="sm"
            onClick={togglePresentationMode}
            aria-pressed={presentationMode}
          >
            <Presentation className="size-4" />
            <span className="hidden sm:inline">Apresentar</span>
          </Button>

          {onResetLocal ? (
            <Button variant="ghost" size="sm" onClick={onResetLocal} aria-label="Resetar dados locais">
              <RotateCcw className="size-4" />
            </Button>
          ) : null}

          <Badge className="hidden lg:inline-flex">Live Class</Badge>
        </div>
      </div>
    </header>
  )
}
