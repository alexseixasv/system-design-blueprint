import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface LessonState {
  currentModuleId: string
  currentSlideIndex: number
  completedModuleIds: string[]
  checklistChecked: Record<string, boolean>
  setCurrentModuleId: (id: string) => void
  setCurrentSlideIndex: (index: number) => void
  markCompleted: (id: string) => void
  toggleChecklistItem: (id: string) => void
  resetProgress: () => void
}

export const useLessonStore = create<LessonState>()(
  persist(
    (set, get) => ({
      currentModuleId: 'module-01',
      currentSlideIndex: 0,
      completedModuleIds: [],
      checklistChecked: {},
      setCurrentModuleId: (currentModuleId) =>
        set({ currentModuleId, currentSlideIndex: 0 }),
      setCurrentSlideIndex: (currentSlideIndex) => set({ currentSlideIndex }),
      markCompleted: (id) => {
        const existing = get().completedModuleIds
        if (existing.includes(id)) return
        set({ completedModuleIds: [...existing, id] })
      },
      toggleChecklistItem: (id) =>
        set((s) => ({
          checklistChecked: {
            ...s.checklistChecked,
            [id]: !s.checklistChecked[id],
          },
        })),
      resetProgress: () =>
        set({
          currentModuleId: 'module-01',
          currentSlideIndex: 0,
          completedModuleIds: [],
          checklistChecked: {},
        }),
    }),
    {
      name: 'sdb:v1:lessons',
      partialize: (state) => ({
        currentModuleId: state.currentModuleId,
        completedModuleIds: state.completedModuleIds,
        checklistChecked: state.checklistChecked,
      }),
    },
  ),
)
