import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type AppMode = 'masterclass' | 'playground'
export type ThemePreference = 'dark' | 'light'

interface AppState {
  mode: AppMode
  theme: ThemePreference
  presentationMode: boolean
  showInstructorNotes: boolean
  sidebarOpen: boolean
  countdownSeconds: number | null
  setMode: (mode: AppMode) => void
  setTheme: (theme: ThemePreference) => void
  setPresentationMode: (value: boolean) => void
  togglePresentationMode: () => void
  setShowInstructorNotes: (value: boolean) => void
  setSidebarOpen: (value: boolean) => void
  setCountdownSeconds: (value: number | null) => void
  resetPreferences: () => void
}

const defaults = {
  mode: 'masterclass' as AppMode,
  theme: 'dark' as ThemePreference,
  presentationMode: false,
  showInstructorNotes: false,
  sidebarOpen: true,
  countdownSeconds: null as number | null,
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...defaults,
      setMode: (mode) => set({ mode }),
      setTheme: (theme) => set({ theme }),
      setPresentationMode: (presentationMode) => set({ presentationMode }),
      togglePresentationMode: () =>
        set((s) => ({ presentationMode: !s.presentationMode })),
      setShowInstructorNotes: (showInstructorNotes) => set({ showInstructorNotes }),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      setCountdownSeconds: (countdownSeconds) => set({ countdownSeconds }),
      resetPreferences: () => set({ ...defaults }),
    }),
    {
      name: 'sdb:v1:app',
      partialize: (state) => ({
        mode: state.mode,
        theme: state.theme,
        showInstructorNotes: state.showInstructorNotes,
      }),
    },
  ),
)
