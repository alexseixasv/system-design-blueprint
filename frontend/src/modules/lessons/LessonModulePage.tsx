import { Button } from '@/components/ui/Button'
import { getLessonById, lessons } from '@/data/lessons'
import { AiMentorPanel } from '@/modules/ai-mentor/AiMentorPanel'
import { ArchitectureBuilder } from '@/modules/architecture-builder/ArchitectureBuilder'
import { BlueprintDiagram } from '@/modules/blueprint/BlueprintDiagram'
import { CapacityCalculator } from '@/modules/calculator/CapacityCalculator'
import { ChallengesPanel } from '@/modules/challenges/ChallengesPanel'
import { DecisionMatrixPanel } from '@/modules/decision-matrix/DecisionMatrixPanel'
import { ChecklistPanel } from '@/modules/interview-framework/ChecklistPanel'
import { InterviewFrameworkPanel } from '@/modules/interview-framework/InterviewFrameworkPanel'
import { RequirementsWizard } from '@/modules/requirements/RequirementsWizard'
import { useAppStore } from '@/stores/app-store'
import { useLessonStore } from '@/stores/lesson-store'
import type { LessonSlide } from '@/types/architecture'
import { cn } from '@/utils/cn'
import { ChevronLeft, ChevronRight, MessageCircleQuestion, Mic } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

export function LessonModulePage() {
  const { moduleId } = useParams()
  const navigate = useNavigate()
  const setCurrentModuleId = useLessonStore((s) => s.setCurrentModuleId)
  const slideIndex = useLessonStore((s) => s.currentSlideIndex)
  const setSlideIndex = useLessonStore((s) => s.setCurrentSlideIndex)
  const showNotes = useAppStore((s) => s.showInstructorNotes)
  const setShowNotes = useAppStore((s) => s.setShowInstructorNotes)
  const presentationMode = useAppStore((s) => s.presentationMode)

  const lesson = moduleId ? getLessonById(moduleId) : undefined
  const slides = lesson?.slides ?? []
  const safeIndex = Math.min(slideIndex, Math.max(0, slides.length - 1))
  const slide = slides[safeIndex]
  const modulePos = lessons.findIndex((l) => l.id === lesson?.id)

  useEffect(() => {
    if (lesson) setCurrentModuleId(lesson.id)
  }, [lesson, setCurrentModuleId])

  useEffect(() => {
    if (!lesson) return
    if (slideIndex > lesson.slides.length - 1) setSlideIndex(0)
  }, [lesson, setSlideIndex, slideIndex])

  const go = (nextIndex: number) => {
    if (!lesson) return
    if (nextIndex >= 0 && nextIndex < lesson.slides.length) {
      setSlideIndex(nextIndex)
      return
    }
    if (nextIndex >= lesson.slides.length && modulePos < lessons.length - 1) {
      const next = lessons[modulePos + 1]
      setCurrentModuleId(next.id)
      navigate(next.route ?? `/masterclass/${next.id}`)
      return
    }
    if (nextIndex < 0 && modulePos > 0) {
      const prev = lessons[modulePos - 1]
      setCurrentModuleId(prev.id)
      setSlideIndex(Math.max(0, prev.slides.length - 1))
      navigate(prev.route ?? `/masterclass/${prev.id}`)
    }
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target
      if (target instanceof HTMLElement) {
        const tag = target.tagName
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable
        ) {
          return
        }
      }
      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        event.stopPropagation()
        go(safeIndex + 1)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        event.stopPropagation()
        go(safeIndex - 1)
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  })

  const progressLabel = useMemo(() => {
    if (!lesson) return ''
    return `Slide ${safeIndex + 1}/${slides.length} · Módulo ${lesson.number}/9 · ${lesson.durationMinutes} min`
  }, [lesson, safeIndex, slides.length])

  if (!lesson || !slide) {
    return (
      <div className="space-y-3 py-10">
        <h1 className="font-display text-2xl font-semibold">Módulo não encontrado</h1>
        <Link to="/masterclass/module-01" className="text-primary hover:underline">
          Voltar ao módulo 01
        </Link>
      </div>
    )
  }

  return (
    <div className={cn('flex min-h-[70vh] flex-col', presentationMode && 'min-h-[85vh]')}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-primary">
            Módulo {String(lesson.number).padStart(2, '0')} · {lesson.title}
          </p>
          <p className="text-xs text-text-subtle">{progressLabel}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="ghost" onClick={() => setShowNotes(!showNotes)}>
            {showNotes ? 'Ocultar notas' : 'Notas do instrutor'}
          </Button>
          <Button size="sm" variant="secondary" onClick={() => go(safeIndex - 1)}>
            <ChevronLeft className="size-4" />
            Anterior
          </Button>
          <Button size="sm" variant="primary" onClick={() => go(safeIndex + 1)}>
            Próximo
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full bg-primary transition-[width] duration-300"
          style={{ width: `${((safeIndex + 1) / slides.length) * 100}%` }}
        />
      </div>

      {showNotes && lesson.instructorNotes.length > 0 ? (
        <div className="mb-4 rounded-[var(--radius-sm)] border border-warning/30 bg-warning/5 px-4 py-3 text-sm text-text-muted">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-warning">
            Notas do instrutor
          </p>
          <ul className="list-disc space-y-1 pl-5">
            {lesson.instructorNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <SlideCard slide={slide} presentationMode={presentationMode} />

      {slide.lab ? <LabSurface lab={slide.lab} /> : null}

      <p className="mt-6 text-center text-xs text-text-subtle">
        Atalhos: ← → ou Space · F tela cheia · Esc sair da apresentação
      </p>
    </div>
  )
}

function SlideCard({
  slide,
  presentationMode,
}: {
  slide: LessonSlide
  presentationMode: boolean
}) {
  return (
    <section
      className={cn(
        'panel flex flex-1 flex-col justify-center gap-8 p-8 md:p-12',
        presentationMode && 'p-10 md:p-16',
      )}
    >
      <h1
        className={cn(
          'font-display font-semibold tracking-tight text-balance',
          presentationMode ? 'text-4xl md:text-5xl' : 'text-3xl md:text-4xl',
        )}
      >
        {slide.title}
      </h1>

      <ul className="space-y-4">
        {slide.bullets.map((bullet) => (
          <li
            key={bullet}
            className={cn(
              'flex gap-3 leading-snug text-text',
              presentationMode ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl',
            )}
          >
            <span className="mt-2 size-2.5 shrink-0 rounded-full bg-primary" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {slide.say ? (
        <blockquote className="rounded-[var(--radius-sm)] border border-primary/25 bg-primary-muted px-5 py-4">
          <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary">
            <Mic className="size-3.5" />
            Fale em voz alta
          </p>
          <p
            className={cn(
              'font-medium text-text',
              presentationMode ? 'text-xl md:text-2xl' : 'text-lg md:text-xl',
            )}
          >
            “{slide.say}”
          </p>
        </blockquote>
      ) : null}

      {slide.debate ? (
        <div className="rounded-[var(--radius-sm)] border border-border px-5 py-4">
          <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-text-subtle">
            <MessageCircleQuestion className="size-3.5" />
            Debate com a turma
          </p>
          <p
            className={cn(
              'font-display font-semibold text-primary',
              presentationMode ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl',
            )}
          >
            {slide.debate}
          </p>
        </div>
      ) : null}
    </section>
  )
}

function LabSurface({ lab }: { lab: NonNullable<LessonSlide['lab']> }) {
  return (
    <div className="mt-6 space-y-3 border-t border-border pt-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-text-subtle">
        Laboratório ao vivo
      </p>
      {lab === 'blueprint' ? <BlueprintDiagram /> : null}
      {lab === 'requirements' ? <RequirementsWizard /> : null}
      {lab === 'calculator' ? <CapacityCalculator /> : null}
      {lab === 'matrix' ? <DecisionMatrixPanel /> : null}
      {lab === 'builder' ? <ArchitectureBuilder /> : null}
      {lab === 'challenges' ? (
        <div className="space-y-8">
          <ChallengesPanel />
          <AiMentorPanel />
        </div>
      ) : null}
      {lab === 'interview' ? <InterviewFrameworkPanel /> : null}
      {lab === 'checklist' ? <ChecklistPanel /> : null}
    </div>
  )
}
