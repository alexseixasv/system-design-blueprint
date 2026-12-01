import { useAppStore } from '@/stores/app-store'
import { Button } from '@/components/ui/Button'

export function InstructorNotes({ notes }: { notes: string[] }) {
  const show = useAppStore((s) => s.showInstructorNotes)
  const setShow = useAppStore((s) => s.setShowInstructorNotes)
  if (!notes.length) return null

  return (
    <div className="mt-8 panel p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="font-display text-sm font-semibold">Notas do instrutor</h3>
        <Button variant="ghost" size="sm" onClick={() => setShow(!show)}>
          {show ? 'Ocultar' : 'Mostrar'}
        </Button>
      </div>
      {show ? (
        <ul className="space-y-2 text-sm text-text-muted">
          {notes.map((note) => (
            <li key={note} className="leading-relaxed">
              • {note}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-text-subtle">
          Notas ocultas — úteis durante a live class sem poluir a tela dos alunos.
        </p>
      )}
    </div>
  )
}
