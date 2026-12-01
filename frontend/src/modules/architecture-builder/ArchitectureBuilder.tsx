import { ArchitectureNode } from '@/components/diagram/ArchitectureNode'
import { ComponentDetailPanel } from '@/components/diagram/ComponentDetailPanel'
import { Button } from '@/components/ui/Button'
import { architectureComponents } from '@/data/components'
import { predefinedArchitectures } from '@/data/predefined-architectures'
import { useArchitectureStore } from '@/stores/architecture-store'
import { useRequirementsStore } from '@/stores/requirements-store'
import {
  ARCHITECTURE_CATEGORY_LABELS,
  CATEGORY_COLORS,
  type ArchitectureCategory,
  type ArchitectureNodeData,
} from '@/types/architecture'
import { recommendArchitecture } from '@/utils/decision-engine'
import { toDecisionProfile } from '@/utils/requirements-mapper'
import { cn } from '@/utils/cn'
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  useReactFlow,
  type Connection,
  type Edge,
  type Node,
  type NodeTypes,
  type OnConnect,
} from '@xyflow/react'
import {
  Download,
  Expand,
  Redo2,
  RotateCcw,
  Undo2,
  Upload,
  Wand2,
} from 'lucide-react'
import { useCallback, useMemo, useRef, useState, type DragEvent } from 'react'

const EDGE_LABELS = [
  'HTTPS',
  'REST',
  'gRPC',
  'WebSocket',
  'SQL',
  'Publish',
  'Consume',
  'Replication',
  'Cache Lookup',
  'Event Stream',
  'Telemetry',
] as const

const nodeTypes = { architectureNode: ArchitectureNode } satisfies NodeTypes

type BuilderMode = 'free' | 'guided'

function newNodeId() {
  return `n-${crypto.randomUUID().slice(0, 8)}`
}

function ArchitectureBuilderInner() {
  const nodes = useArchitectureStore((s) => s.nodes)
  const edges = useArchitectureStore((s) => s.edges)
  const selectedNodeId = useArchitectureStore((s) => s.selectedNodeId)
  const setGraph = useArchitectureStore((s) => s.setGraph)
  const setSelectedNodeId = useArchitectureStore((s) => s.setSelectedNodeId)
  const undo = useArchitectureStore((s) => s.undo)
  const redo = useArchitectureStore((s) => s.redo)
  const reset = useArchitectureStore((s) => s.reset)
  const requirements = useRequirementsStore((s) => s.requirements)
  const { fitView } = useReactFlow()

  const [mode, setMode] = useState<BuilderMode>('free')
  const [edgeLabel, setEdgeLabel] = useState<(typeof EDGE_LABELS)[number]>('HTTPS')
  const [categoryFilter, setCategoryFilter] = useState<ArchitectureCategory | 'all'>('all')
  const [guidance, setGuidance] = useState<ReturnType<typeof recommendArchitecture> | null>(
    null,
  )
  const [fullscreen, setFullscreen] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)

  const selectedComponentId = useMemo(() => {
    const node = nodes.find((n) => n.id === selectedNodeId)
    return (node?.data as ArchitectureNodeData | undefined)?.componentId ?? null
  }, [nodes, selectedNodeId])

  const palette = useMemo(() => {
    return architectureComponents.filter(
      (c) => categoryFilter === 'all' || c.category === categoryFilter,
    )
  }, [categoryFilter])

  const persist = useCallback(
    (nextNodes: Node[], nextEdges: Edge[], recordHistory = true) => {
      setGraph(nextNodes, nextEdges, recordHistory)
    },
    [setGraph],
  )

  const onConnect: OnConnect = useCallback(
    (connection: Connection) => {
      const next = addEdge(
        {
          ...connection,
          id: `e-${crypto.randomUUID().slice(0, 8)}`,
          label: edgeLabel,
          animated: edgeLabel === 'Replication' || edgeLabel === 'Consume',
        },
        edges,
      )
      persist(nodes, next)
    },
    [edgeLabel, edges, nodes, persist],
  )

  const addComponent = useCallback(
    (componentId: string, position?: { x: number; y: number }) => {
      const component = architectureComponents.find((c) => c.id === componentId)
      if (!component) return
      const id = newNodeId()
      const node: Node = {
        id,
        type: 'architectureNode',
        position: position ?? {
          x: 120 + (nodes.length % 5) * 40,
          y: 80 + nodes.length * 24,
        },
        data: {
          componentId: component.id,
          label: component.name,
          category: component.category,
        } satisfies ArchitectureNodeData,
      }
      persist([...nodes, node], edges)
      setSelectedNodeId(id)
    },
    [edges, nodes, persist, setSelectedNodeId],
  )

  const onDragStart = (event: DragEvent, componentId: string) => {
    event.dataTransfer.setData('application/sdb-component', componentId)
    event.dataTransfer.effectAllowed = 'move'
  }

  const onDrop = (event: DragEvent) => {
    event.preventDefault()
    const componentId = event.dataTransfer.getData('application/sdb-component')
    if (!componentId) return
    const bounds = (event.target as HTMLElement)
      .closest('.react-flow')
      ?.getBoundingClientRect()
    const position = bounds
      ? { x: event.clientX - bounds.left - 70, y: event.clientY - bounds.top - 20 }
      : undefined
    addComponent(componentId, position)
  }

  const runGuided = () => {
    const profile = toDecisionProfile(requirements)
    const result = recommendArchitecture(profile)
    setGuidance(result)
    setMode('guided')

    const existing = new Set(
      nodes.map((n) => (n.data as ArchitectureNodeData).componentId),
    )
    const toAdd = result.recommended.filter((id) => !existing.has(id))
    if (toAdd.length === 0) return

    let nextNodes = [...nodes]
    toAdd.forEach((componentId, index) => {
      const component = architectureComponents.find((c) => c.id === componentId)
      if (!component) return
      nextNodes.push({
        id: newNodeId(),
        type: 'architectureNode',
        position: { x: 100 + (index % 4) * 200, y: 360 + Math.floor(index / 4) * 100 },
        data: {
          componentId: component.id,
          label: component.name,
          category: component.category,
        },
      })
    })
    persist(nextNodes, edges)
    queueMicrotask(() => fitView({ padding: 0.2 }))
  }

  const loadPredefined = (id: string) => {
    const arch = predefinedArchitectures.find((a) => a.id === id)
    if (!arch) return
    persist(arch.nodes as Node[], arch.edges as Edge[])
    queueMicrotask(() => fitView({ padding: 0.2 }))
  }

  const exportJson = () => {
    const blob = new Blob([JSON.stringify({ nodes, edges }, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'architecture.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const importJson = async (file: File) => {
    const text = await file.text()
    const parsed = JSON.parse(text) as { nodes?: Node[]; edges?: Edge[] }
    if (!parsed.nodes || !parsed.edges) throw new Error('JSON inválido')
    persist(parsed.nodes, parsed.edges)
  }

  const toggleFullscreen = async () => {
    const el = shellRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      await el.requestFullscreen()
      setFullscreen(true)
    } else {
      await document.exitFullscreen()
      setFullscreen(false)
    }
  }

  const categories = Object.keys(ARCHITECTURE_CATEGORY_LABELS) as ArchitectureCategory[]

  return (
    <div
      ref={shellRef}
      className={cn('space-y-4', fullscreen && 'bg-bg p-4')}
    >
      <div className="flex flex-wrap items-center gap-2">
        <div className="rounded-[var(--radius-sm)] border border-border p-0.5">
          <button
            type="button"
            className={cn(
              'rounded px-3 py-1.5 text-xs font-medium',
              mode === 'free' ? 'bg-primary text-[#0b0b0b]' : 'text-text-muted',
            )}
            onClick={() => setMode('free')}
          >
            Free Design
          </button>
          <button
            type="button"
            className={cn(
              'rounded px-3 py-1.5 text-xs font-medium',
              mode === 'guided' ? 'bg-primary text-[#0b0b0b]' : 'text-text-muted',
            )}
            onClick={() => setMode('guided')}
          >
            Guided Mode
          </button>
        </div>
        <Button size="sm" variant="primary" onClick={runGuided}>
          <Wand2 className="size-4" />
          Gerar recomendações
        </Button>
        <Button size="sm" onClick={undo}>
          <Undo2 className="size-4" />
          Undo
        </Button>
        <Button size="sm" onClick={redo}>
          <Redo2 className="size-4" />
          Redo
        </Button>
        <Button size="sm" variant="ghost" onClick={() => fitView({ padding: 0.2 })}>
          Fit view
        </Button>
        <Button size="sm" variant="ghost" onClick={toggleFullscreen}>
          <Expand className="size-4" />
          Fullscreen
        </Button>
        <Button size="sm" variant="ghost" onClick={exportJson}>
          <Download className="size-4" />
          Export JSON
        </Button>
        <Button size="sm" variant="ghost" onClick={() => fileRef.current?.click()}>
          <Upload className="size-4" />
          Import JSON
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) void importJson(file).catch(() => alert('Falha ao importar JSON'))
            e.target.value = ''
          }}
        />
        <Button
          size="sm"
          variant="danger"
          onClick={() => {
            if (window.confirm('Resetar diagrama?')) reset()
          }}
        >
          <RotateCcw className="size-4" />
          Reset
        </Button>
        <select
          className="rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-2 py-1.5 text-xs"
          defaultValue=""
          onChange={(e) => {
            if (e.target.value) loadPredefined(e.target.value)
            e.target.value = ''
          }}
        >
          <option value="">Carregar predefinida…</option>
          {predefinedArchitectures.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-xs text-text-muted">
          Label da aresta
          <select
            className="rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-2 py-1.5"
            value={edgeLabel}
            onChange={(e) => setEdgeLabel(e.target.value as (typeof EDGE_LABELS)[number])}
          >
            {EDGE_LABELS.map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-4 xl:grid-cols-[240px_1fr_300px]">
        <aside className="panel max-h-[640px] space-y-3 overflow-y-auto p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-text-subtle">
            Palette
          </p>
          <select
            className="w-full rounded-[var(--radius-sm)] border border-border bg-bg-elevated px-2 py-1.5 text-xs"
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as ArchitectureCategory | 'all')
            }
          >
            <option value="all">Todas as categorias</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {ARCHITECTURE_CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
          <ul className="space-y-1">
            {palette.map((component) => (
              <li key={component.id}>
                <button
                  type="button"
                  draggable
                  onDragStart={(e) => onDragStart(e, component.id)}
                  onClick={() => addComponent(component.id)}
                  className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] border border-transparent px-2 py-1.5 text-left text-xs hover:border-border hover:bg-white/5"
                >
                  <span
                    className="size-2 rounded-full"
                    style={{ background: CATEGORY_COLORS[component.category] }}
                  />
                  <span className="truncate">{component.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div
          className="panel h-[640px] overflow-hidden"
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={(changes) => {
              // Apply positional/selection changes without always exploding history.
              const next = [...nodes]
              let mutated = false
              for (const change of changes) {
                if (change.type === 'position' && change.position && change.id) {
                  const idx = next.findIndex((n) => n.id === change.id)
                  if (idx >= 0) {
                    next[idx] = { ...next[idx], position: change.position }
                    mutated = true
                  }
                }
                if (change.type === 'remove' && change.id) {
                  const filtered = next.filter((n) => n.id !== change.id)
                  persist(
                    filtered,
                    edges.filter((e) => e.source !== change.id && e.target !== change.id),
                  )
                  return
                }
                if (change.type === 'select' && change.id) {
                  if (change.selected) setSelectedNodeId(change.id)
                }
              }
              if (mutated) {
                persist(next, edges, changeIsDragEnd(changes))
              }
            }}
            onEdgesChange={(changes) => {
              let next = edges
              for (const change of changes) {
                if (change.type === 'remove' && change.id) {
                  next = next.filter((e) => e.id !== change.id)
                }
              }
              if (next !== edges) persist(nodes, next)
            }}
            onConnect={onConnect}
            onNodeClick={(_, node) => setSelectedNodeId(node.id)}
            fitView
            proOptions={{ hideAttribution: true }}
          >
            <Background gap={18} size={1} color="rgba(255,255,255,0.06)" />
            <Controls />
            <MiniMap pannable zoomable nodeColor={() => '#44d62c'} maskColor="rgba(0,0,0,0.55)" />
          </ReactFlow>
        </div>

        <div className="space-y-3">
          <ComponentDetailPanel
            componentId={selectedComponentId}
            onClose={() => setSelectedNodeId(null)}
          />
          {guidance ? (
            <div className="panel max-h-[420px] space-y-2 overflow-y-auto p-3 text-sm">
              <p className="font-display text-sm font-semibold">Recomendações (determinísticas)</p>
              <p className="text-xs text-text-subtle">
                Geradas a partir do Requirements Wizard — não são feedback de IA.
              </p>
              <List title="Recommended" items={guidance.recommended} />
              <List title="Optional" items={guidance.optional} />
              <List title="Possibly unnecessary" items={guidance.unnecessary} />
              <div>
                <p className="text-xs font-semibold uppercase text-text-subtle">Explanations</p>
                <ul className="mt-1 space-y-1 text-xs text-text-muted">
                  {guidance.explanations.slice(0, 8).map((e) => (
                    <li key={`${e.componentId}-${e.reason.slice(0, 12)}`}>
                      <span className="text-primary">{e.componentId}</span>: {e.reason}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : mode === 'guided' ? (
            <div className="panel p-3 text-sm text-text-muted">
              Clique em <strong className="text-text">Gerar recomendações</strong> para mapear o
              wizard de requirements nas regras do decision engine.
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

function changeIsDragEnd(changes: unknown): boolean {
  if (!Array.isArray(changes)) return false
  return changes.some(
    (c) =>
      typeof c === 'object' &&
      c !== null &&
      'type' in c &&
      (c as { type: string; dragging?: boolean }).type === 'position' &&
      (c as { dragging?: boolean }).dragging === false,
  )
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <div>
      <p className="text-xs font-semibold uppercase text-text-subtle">{title}</p>
      <p className="text-xs text-text-muted">{items.join(', ')}</p>
    </div>
  )
}

export function ArchitectureBuilder() {
  return (
    <ReactFlowProvider>
      <ArchitectureBuilderInner />
    </ReactFlowProvider>
  )
}
