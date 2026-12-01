import { CATEGORY_COLORS, type ArchitectureNodeData } from '@/types/architecture'
import { cn } from '@/utils/cn'
import { Handle, Position, type Node, type NodeProps } from '@xyflow/react'

export type ArchitectureFlowNode = Node<ArchitectureNodeData, 'architectureNode'>

export function ArchitectureNode({ data, selected }: NodeProps<ArchitectureFlowNode>) {
  const color = CATEGORY_COLORS[data.category] ?? '#94a3b8'

  return (
    <div
      className={cn(
        'min-w-[140px] max-w-[180px] rounded-[var(--radius-sm)] border bg-bg-elevated px-3 py-2 shadow-lg',
        selected ? 'ring-2 ring-primary' : 'border-border',
      )}
      style={{ borderColor: selected ? undefined : color }}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!size-2.5 !border-border !bg-bg-surface"
      />
      <div className="flex items-center gap-2">
        <span
          className="size-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden
        />
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-text">{data.label}</p>
          <p className="truncate text-[10px] uppercase tracking-wide text-text-subtle">
            {data.category}
          </p>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="!size-2.5 !border-border !bg-bg-surface"
      />
    </div>
  )
}
