import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { RequirementsProfile } from '@/types/architecture'

export const defaultRequirements: RequirementsProfile = {
  problemStatement: '',
  functionalRequirements: [],
  assumptions: [],
  dailyActiveUsers: 100_000,
  requestsPerUser: 20,
  readWriteRatio: { read: 80, write: 20 },
  peakMultiplier: 3,
  latencyMs: 200,
  availabilityTarget: 0.999,
  consistency: 'strong',
  durability: 'high',
  dataAccessPattern: 'read-heavy',
  geographicDistribution: 'single-region',
  realtime: false,
  asyncProcessing: false,
  fileStorage: false,
  search: false,
  securityNotes: '',
  regulatoryNotes: '',
  budgetNotes: '',
}

interface RequirementsState {
  requirements: RequirementsProfile
  setRequirements: (patch: Partial<RequirementsProfile>) => void
  resetRequirements: () => void
}

export const useRequirementsStore = create<RequirementsState>()(
  persist(
    (set) => ({
      requirements: defaultRequirements,
      setRequirements: (patch) =>
        set((s) => ({ requirements: { ...s.requirements, ...patch } })),
      resetRequirements: () => set({ requirements: defaultRequirements }),
    }),
    { name: 'sdb:v1:requirements' },
  ),
)
