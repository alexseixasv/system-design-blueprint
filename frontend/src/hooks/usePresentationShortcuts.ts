import { useAppStore } from '@/stores/app-store'
import { useEffect } from 'react'

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  )
}

/** Fullscreen / escape only. Slide arrows are owned by LessonModulePage. */
export function usePresentationShortcuts() {
  const presentationMode = useAppStore((s) => s.presentationMode)
  const setPresentationMode = useAppStore((s) => s.setPresentationMode)

  useEffect(() => {
    const onKeyDown = async (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return

      if (event.key === 'Escape' && presentationMode) {
        setPresentationMode(false)
        if (document.fullscreenElement) {
          await document.exitFullscreen().catch(() => undefined)
        }
        return
      }

      if (event.key.toLowerCase() === 'f' && !event.metaKey && !event.ctrlKey) {
        event.preventDefault()
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen().catch(() => undefined)
          setPresentationMode(true)
        } else {
          await document.exitFullscreen().catch(() => undefined)
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [presentationMode, setPresentationMode])
}
