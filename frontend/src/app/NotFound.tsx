import { Button } from '@/components/ui/Button'
import { useNavigate } from 'react-router-dom'

export function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-lg space-y-4 py-16 text-center">
      <p className="text-sm uppercase tracking-wide text-text-subtle">404</p>
      <h1 className="font-display text-3xl font-semibold">Página não encontrada</h1>
      <p className="text-text-muted">
        Essa rota não existe neste blueprint. Volte à masterclass ou ao playground.
      </p>
      <div className="flex justify-center gap-2">
        <Button variant="primary" onClick={() => navigate('/masterclass/module-01')}>
          Masterclass
        </Button>
        <Button variant="secondary" onClick={() => navigate('/playground/calculator')}>
          Playground
        </Button>
      </div>
    </div>
  )
}
