import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ChallengeState {
  currentChallengeId: string | null
  ecommerceRound: number
  evaluationHistory: Array<{
    id: string
    challengeId: string
    summary: string
    overallScore: number
    at: string
    source: 'ai' | 'deterministic'
  }>
  setCurrentChallengeId: (id: string | null) => void
  setEcommerceRound: (round: number) => void
  revealNextEcommerceRound: () => void
  addEvaluation: (entry: ChallengeState['evaluationHistory'][number]) => void
  resetChallengeState: () => void
}

export const useChallengeStore = create<ChallengeState>()(
  persist(
    (set, get) => ({
      currentChallengeId: null,
      ecommerceRound: 1,
      evaluationHistory: [],
      setCurrentChallengeId: (currentChallengeId) => set({ currentChallengeId }),
      setEcommerceRound: (ecommerceRound) => set({ ecommerceRound }),
      revealNextEcommerceRound: () =>
        set({ ecommerceRound: Math.min(6, get().ecommerceRound + 1) }),
      addEvaluation: (entry) =>
        set((s) => ({
          evaluationHistory: [entry, ...s.evaluationHistory].slice(0, 20),
        })),
      resetChallengeState: () =>
        set({
          currentChallengeId: null,
          ecommerceRound: 1,
          evaluationHistory: [],
        }),
    }),
    { name: 'sdb:v1:challenges' },
  ),
)
