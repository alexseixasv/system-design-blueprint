import { AiMentorPanel } from '@/modules/ai-mentor/AiMentorPanel'
import { ArchitectureBuilder } from '@/modules/architecture-builder/ArchitectureBuilder'
import { BlueprintDiagram } from '@/modules/blueprint/BlueprintDiagram'
import { CapacityCalculator } from '@/modules/calculator/CapacityCalculator'
import { ChallengesPanel } from '@/modules/challenges/ChallengesPanel'
import { DecisionMatrixPanel } from '@/modules/decision-matrix/DecisionMatrixPanel'
import { useAppStore } from '@/stores/app-store'
import { useEffect, type ReactNode } from 'react'

function PlaygroundShell({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  const setMode = useAppStore((s) => s.setMode)
  useEffect(() => {
    setMode('playground')
  }, [setMode])

  return (
    <div className="space-y-6">
      <header className="space-y-2 border-b border-border pb-5">
        <p className="text-xs uppercase tracking-wide text-text-subtle">Playground</p>
        <h1 className="font-display text-3xl font-semibold">{title}</h1>
        <p className="max-w-3xl text-text-muted">{description}</p>
      </header>
      {children}
    </div>
  )
}

export function PlaygroundCalculatorPage() {
  return (
    <PlaygroundShell
      title="Capacity Calculator"
      description="Estimativas determinísticas com fórmulas explícitas e cenários prontos para a live class."
    >
      <CapacityCalculator />
    </PlaygroundShell>
  )
}

export function PlaygroundBlueprintPage() {
  return (
    <PlaygroundShell
      title="Architecture Blueprint"
      description="Catálogo interativo das 8 camadas — referência, não checklist obrigatório."
    >
      <BlueprintDiagram />
    </PlaygroundShell>
  )
}

export function PlaygroundMatrixPage() {
  return (
    <PlaygroundShell
      title="Decision Matrix"
      description="Problemas → soluções candidatas com preconditions, trade-offs e failure modes."
    >
      <DecisionMatrixPanel />
    </PlaygroundShell>
  )
}

export function PlaygroundBuilderPage() {
  return (
    <PlaygroundShell
      title="Architecture Builder"
      description="Free design e Guided Mode com recomendações explicáveis do decision engine."
    >
      <ArchitectureBuilder />
    </PlaygroundShell>
  )
}

export function PlaygroundChallengesPage() {
  return (
    <PlaygroundShell
      title="Challenges"
      description="Dez desafios clássicos e o e-commerce progressivo round a round."
    >
      <ChallengesPanel />
    </PlaygroundShell>
  )
}

export function PlaygroundAiMentorPage() {
  return (
    <PlaygroundShell
      title="AI Mentor"
      description="Feedback opcional via backend. Offline: apenas checks determinísticos e dicas pré-definidas."
    >
      <AiMentorPanel />
    </PlaygroundShell>
  )
}
