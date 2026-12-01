import { useEffect, useState } from 'react'
import { getAiStatus, type AiStatusResponse } from '@/services/ai'

export function useAiStatus() {
  const [data, setData] = useState<AiStatusResponse | null>(null)
  const [status, setStatus] = useState<'loading' | 'enabled' | 'disabled' | 'error'>(
    'loading',
  )

  useEffect(() => {
    let cancelled = false
    getAiStatus()
      .then((res) => {
        if (cancelled) return
        setData(res)
        setStatus(res.enabled ? 'enabled' : 'disabled')
      })
      .catch(() => {
        if (cancelled) return
        setStatus('disabled')
        setData({
          enabled: false,
          configured: false,
          model: null,
          message: 'Backend indisponível. Recursos determinísticos seguem ativos.',
        })
      })
    return () => {
      cancelled = true
    }
  }, [])

  return {
    status,
    data,
    label:
      data?.message ??
      (status === 'loading'
        ? 'Verificando AI Mentor...'
        : 'AI Mentor offline — modo determinístico'),
  }
}
