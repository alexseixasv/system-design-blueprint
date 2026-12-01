import { ArchitectureNode } from '@/components/diagram/ArchitectureNode'
import { ComponentDetailPanel } from '@/components/diagram/ComponentDetailPanel'
import { architectureComponents } from '@/data/components'
import {
  ARCHITECTURE_LAYER_LABELS,
  type ArchitectureLayer,
  type ArchitectureNodeData,
} from '@/types/architecture'
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  type Edge,
  type Node,
  type NodeTypes,
} from '@xyflow/react'
import { useMemo, useState } from 'react'

const nodeTypes = { architectureNode: ArchitectureNode } satisfies NodeTypes

function buildBlueprintGraph(): { nodes: Node<ArchitectureNodeData>[]; edges: Edge[] } {
  const byLayer = new Map<ArchitectureLayer, typeof architectureComponents>()
  for (const component of architectureComponents) {
    const list = byLayer.get(component.layer) ?? []
    list.push(component)
    byLayer.set(component.layer, list)
  }

  const nodes: Node<ArchitectureNodeData>[] = []
  const edges: Edge[] = []

  for (let layer = 1; layer <= 8; layer += 1) {
    const layerNum = layer as ArchitectureLayer
    const comps = byLayer.get(layerNum) ?? []
    comps.forEach((component, index) => {
      const id = component.id
      nodes.push({
        id,
        type: 'architectureNode',
        position: { x: (layer - 1) * 220, y: index * 90 },
        data: {
          componentId: component.id,
          label: component.name,
          category: component.category,
        },
        draggable: false,
      })
    })

    // Connect consecutive layers with a few illustrative edges (read-only education).
    if (layer > 1) {
      const prev = byLayer.get((layer - 1) as ArchitectureLayer) ?? []
      const curr = comps
      const count = Math.min(3, prev.length, curr.length)
      for (let i = 0; i < count; i += 1) {
        edges.push({
          id: `bp-${prev[i].id}-${curr[i].id}`,
          source: prev[i].id,
          target: curr[i].id,
          animated: false,
        })
      }
    }
  }

  return { nodes, edges }
}

function BlueprintCanvas() {
  const initial = useMemo(() => buildBlueprintGraph(), [])
  const [nodes, , onNodesChange] = useNodesState(initial.nodes)
  const [edges, , onEdgesChange] = useEdgesState(initial.edges)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 text-xs text-text-subtle">
        {(Object.entries(ARCHITECTURE_LAYER_LABELS) as [string, string][]).map(([k, label]) => (
          <span key={k} className="rounded border border-border px-2 py-1">
            {k}. {label}
          </span>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="panel h-[560px] overflow-hidden">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable
            fitView
            minZoom={0.25}
            onNodeClick={(_, node) => setSelectedId(String(node.id))}
            proOptions={{ hideAttribution: true }}
          >
            <Background gap={18} size={1} color="rgba(255,255,255,0.06)" />
            <Controls />
            <MiniMap
              pannable
              zoomable
              nodeColor={() => '#44d62c'}
              maskColor="rgba(0,0,0,0.6)"
            />
          </ReactFlow>
        </div>
        {selectedId ? (
          <ComponentDetailPanel componentId={selectedId} onClose={() => setSelectedId(null)} />
        ) : (
          <aside className="panel p-4 text-sm text-text-muted">
            Clique em um componente para abrir when to use / when not to use, trade-offs e
            perguntas de entrevista. Este blueprint é um catálogo — não um checklist
            mandatório.
          </aside>
        )}
      </div>
    </div>
  )
}

export function BlueprintDiagram() {
  return (
    <ReactFlowProvider>
      <BlueprintCanvas />
    </ReactFlowProvider>
  )
}
