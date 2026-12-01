import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CapacityInputs } from '@/utils/capacity'
import { defaultCapacityInputs } from '@/utils/capacity'

interface CalculatorState {
  inputs: CapacityInputs
  setInputs: (patch: Partial<CapacityInputs>) => void
  resetInputs: () => void
  loadScenario: (inputs: CapacityInputs) => void
}

export const useCalculatorStore = create<CalculatorState>()(
  persist(
    (set) => ({
      inputs: defaultCapacityInputs,
      setInputs: (patch) => set((s) => ({ inputs: { ...s.inputs, ...patch } })),
      resetInputs: () => set({ inputs: defaultCapacityInputs }),
      loadScenario: (inputs) => set({ inputs }),
    }),
    { name: 'sdb:v1:calculator' },
  ),
)
