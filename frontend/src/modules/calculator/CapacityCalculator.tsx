import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { calculatorScenarios } from '@/data/calculator-scenarios'
import { useCalculatorStore } from '@/stores/calculator-store'
import {
  estimateCapacity,
  type CapacityInputs,
  CapacityValidationError,
} from '@/utils/capacity'
import { formatBytes, formatDuration, formatNumber, formatRps } from '@/utils/units'
import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const fieldLabels: Partial<Record<keyof CapacityInputs, string>> = {
  dailyActiveUsers: 'DAU (usuários ativos/dia)',
  requestsPerUserPerDay: 'Requests por usuário/dia',
  peakMultiplier: 'Peak multiplier',
  readPercentage: 'Reads (%)',
  writePercentage: 'Writes (%)',
  avgRequestPayloadBytes: 'Payload médio request (bytes)',
  avgResponsePayloadBytes: 'Payload médio response (bytes)',
  avgPersistedRecordBytes: 'Registro persistido (bytes)',
  retentionDays: 'Retenção (dias)',
  replicationFactor: 'Fator de replicação',
  cacheHitRatio: 'Cache hit ratio (0–1)',
  cacheableReadPercentage: 'Reads cacheáveis (0–1)',
  targetAvailability: 'Disponibilidade alvo (0–1)',
  avgLatencyMs: 'Latência média (ms)',
  sustainedInstanceRps: 'RPS sustentável por instância',
}

export function CapacityCalculator() {
  const inputs = useCalculatorStore((s) => s.inputs)
  const setInputs = useCalculatorStore((s) => s.setInputs)
  const resetInputs = useCalculatorStore((s) => s.resetInputs)
  const loadScenario = useCalculatorStore((s) => s.loadScenario)
  const { results, error } = useMemo(() => {
    try {
      return { results: estimateCapacity(inputs), error: null as string | null }
    } catch (err) {
      const message =
        err instanceof CapacityValidationError ? err.message : 'Entradas inválidas'
      return { results: null, error: message }
    }
  }, [inputs])

  const chartData = results
    ? [
        { name: 'Avg RPS', value: results.averageRps },
        { name: 'Peak RPS', value: results.peakRps },
        { name: 'Read RPS', value: results.readRps },
        { name: 'Write RPS', value: results.writeRps },
        { name: 'DB Read RPS', value: results.estimatedDbReadRps },
      ]
    : []

  const numericFields = Object.keys(fieldLabels) as (keyof CapacityInputs)[]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm text-text-muted">Cenários:</span>
        {calculatorScenarios.map((scenario) => (
          <Button
            key={scenario.id}
            size="sm"
            variant="secondary"
            onClick={() => loadScenario(scenario.inputs)}
            title={scenario.description}
          >
            {scenario.name}
          </Button>
        ))}
        <Button size="sm" variant="ghost" onClick={resetInputs}>
          Resetar
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel space-y-3 p-4">
          <h3 className="font-display text-sm font-semibold">Entradas</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {numericFields.map((key) => (
              <label key={key} className="space-y-1 text-xs text-text-muted">
                <span>{fieldLabels[key]}</span>
                <Input
                  type="number"
                  step="any"
                  value={inputs[key] ?? ''}
                  onChange={(e) => {
                    const next = Number(e.target.value)
                    if (Number.isNaN(next)) return
                    if (key === 'readPercentage') {
                      setInputs({ readPercentage: next, writePercentage: 100 - next })
                    } else if (key === 'writePercentage') {
                      setInputs({ writePercentage: next, readPercentage: 100 - next })
                    } else {
                      setInputs({ [key]: next })
                    }
                  }}
                />
              </label>
            ))}
          </div>
          {error ? <p className="text-sm text-danger">{error}</p> : null}
        </div>

        <div className="space-y-4">
          <div className="panel grid gap-3 p-4 sm:grid-cols-2">
            <Metric label="Requests/dia" value={results ? formatNumber(results.dailyRequests, 0) : '—'} />
            <Metric label="Peak RPS" value={results ? formatRps(results.peakRps) : '—'} />
            <Metric
              label="Storage retido"
              value={results ? formatBytes(results.retainedStorageBytes) : '—'}
            />
            <Metric
              label="Storage replicado"
              value={results ? formatBytes(results.replicatedStorageBytes) : '—'}
            />
            <Metric
              label="Bandwidth in"
              value={results ? `${formatBytes(results.inboundBandwidthBytesPerSec)}/s` : '—'}
            />
            <Metric
              label="Bandwidth out"
              value={results ? `${formatBytes(results.outboundBandwidthBytesPerSec)}/s` : '—'}
            />
            <Metric
              label="Concurrent in-flight"
              value={results ? formatNumber(results.concurrentInFlightRequests) : '—'}
            />
            <Metric
              label="Instâncias estimadas"
              value={
                results?.estimatedAppInstances != null
                  ? String(results.estimatedAppInstances)
                  : '—'
              }
            />
            <Metric
              label="Downtime permitido / dia"
              value={results ? formatDuration(results.allowedDowntimeSecondsPerDay) : '—'}
            />
            <Metric
              label="DB read RPS (estimado)"
              value={results ? formatRps(results.estimatedDbReadRps) : '—'}
            />
          </div>

          <div className="panel h-64 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#b3b3b3', fontSize: 11 }} />
                <YAxis tick={{ fill: '#b3b3b3', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: '#171717',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 8,
                  }}
                />
                <Bar dataKey="value" fill="#44d62c" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {results ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="panel p-4">
            <h3 className="mb-2 font-display text-sm font-semibold">Fórmulas</h3>
            <ul className="space-y-2 font-mono text-xs text-text-muted">
              {Object.entries(results.formulas).map(([key, formula]) => (
                <li key={key}>
                  <span className="text-primary">{key}</span>: {formula}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel p-4">
            <h3 className="mb-2 font-display text-sm font-semibold">Assumptions</h3>
            <ul className="list-disc space-y-1 pl-4 text-sm text-text-muted">
              {results.assumptions.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-text-subtle">{label}</p>
      <p className="font-display text-lg font-semibold text-text">{value}</p>
    </div>
  )
}
