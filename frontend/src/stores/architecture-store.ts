import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Edge, Node } from '@xyflow/react'

interface ArchitectureState {
  nodes: Node[]
  edges: Edge[]
  selectedNodeId: string | null
  history: { nodes: Node[]; edges: Edge[] }[]
  future: { nodes: Node[]; edges: Edge[] }[]
  setGraph: (nodes: Node[], edges: Edge[], recordHistory?: boolean) => void
  setSelectedNodeId: (id: string | null) => void
  undo: () => void
  redo: () => void
  reset: () => void
}

function cloneGraph(nodes: Node[], edges: Edge[]) {
  return {
    nodes: structuredClone(nodes),
    edges: structuredClone(edges),
  }
}

export const useArchitectureStore = create<ArchitectureState>()(
  persist(
    (set, get) => ({
      nodes: [],
      edges: [],
      selectedNodeId: null,
      history: [],
      future: [],
      setGraph: (nodes, edges, recordHistory = true) => {
        const current = get()
        if (recordHistory) {
          set({
            nodes,
            edges,
            history: [...current.history.slice(-40), cloneGraph(current.nodes, current.edges)],
            future: [],
          })
        } else {
          set({ nodes, edges })
        }
      },
      setSelectedNodeId: (selectedNodeId) => set({ selectedNodeId }),
      undo: () => {
        const { history, nodes, edges, future } = get()
        if (history.length === 0) return
        const previous = history[history.length - 1]
        set({
          nodes: previous.nodes,
          edges: previous.edges,
          history: history.slice(0, -1),
          future: [cloneGraph(nodes, edges), ...future].slice(0, 40),
        })
      },
      redo: () => {
        const { future, nodes, edges, history } = get()
        if (future.length === 0) return
        const next = future[0]
        set({
          nodes: next.nodes,
          edges: next.edges,
          future: future.slice(1),
          history: [...history, cloneGraph(nodes, edges)].slice(-40),
        })
      },
      reset: () =>
        set({
          nodes: [],
          edges: [],
          selectedNodeId: null,
          history: [],
          future: [],
        }),
    }),
    {
      name: 'sdb:v1:architecture',
      partialize: (state) => ({
        nodes: state.nodes,
        edges: state.edges,
      }),
    },
  ),
)
