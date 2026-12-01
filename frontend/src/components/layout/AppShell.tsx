import { Sidebar } from '@/components/layout/Sidebar'
import { TopBar } from '@/components/layout/TopBar'
import { usePresentationShortcuts } from '@/hooks/usePresentationShortcuts'
import { useAppStore } from '@/stores/app-store'
import { useArchitectureStore } from '@/stores/architecture-store'
import { useCalculatorStore } from '@/stores/calculator-store'
import { useChallengeStore } from '@/stores/challenge-store'
import { useLessonStore } from '@/stores/lesson-store'
import { useRequirementsStore } from '@/stores/requirements-store'
import { cn } from '@/utils/cn'
import { Outlet } from 'react-router-dom'

export function AppShell() {
  const presentationMode = useAppStore((s) => s.presentationMode)
  usePresentationShortcuts()

  const resetLocal = () => {
    if (!window.confirm('Resetar progresso, preferências e diagramas locais?')) return
    useAppStore.getState().resetPreferences()
    useLessonStore.getState().resetProgress()
    useRequirementsStore.getState().resetRequirements()
    useCalculatorStore.getState().resetInputs()
    useArchitectureStore.getState().reset()
    useChallengeStore.getState().resetChallengeState()
  }

  return (
    <div
      className={cn(
        'flex min-h-full flex-col',
        presentationMode && 'presentation-mode',
      )}
    >
      <TopBar onResetLocal={resetLocal} />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main className="presentation-content min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-8 lg:py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
