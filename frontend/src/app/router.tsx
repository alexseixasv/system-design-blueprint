import { HomeRedirect } from '@/app/HomeRedirect'
import { NotFound } from '@/app/NotFound'
import { AppShell } from '@/components/layout/AppShell'
import { LessonModulePage } from '@/modules/lessons/LessonModulePage'
import {
  PlaygroundAiMentorPage,
  PlaygroundBlueprintPage,
  PlaygroundBuilderPage,
  PlaygroundCalculatorPage,
  PlaygroundChallengesPage,
  PlaygroundMatrixPage,
} from '@/modules/playground/PlaygroundPages'
import { useAppStore } from '@/stores/app-store'
import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'

function MasterclassModeSync() {
  const setMode = useAppStore((s) => s.setMode)
  const location = useLocation()
  useEffect(() => {
    if (location.pathname.startsWith('/masterclass')) setMode('masterclass')
  }, [location.pathname, setMode])
  return null
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <MasterclassModeSync />
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomeRedirect />} />
          <Route path="masterclass">
            <Route index element={<Navigate to="module-01" replace />} />
            <Route path=":moduleId" element={<LessonModulePage />} />
          </Route>
          <Route path="playground">
            <Route index element={<Navigate to="calculator" replace />} />
            <Route path="calculator" element={<PlaygroundCalculatorPage />} />
            <Route path="blueprint" element={<PlaygroundBlueprintPage />} />
            <Route path="matrix" element={<PlaygroundMatrixPage />} />
            <Route path="builder" element={<PlaygroundBuilderPage />} />
            <Route path="challenges" element={<PlaygroundChallengesPage />} />
            <Route path="ai-mentor" element={<PlaygroundAiMentorPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
