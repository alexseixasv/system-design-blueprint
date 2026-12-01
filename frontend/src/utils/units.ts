const BYTE_UNITS = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'] as const

export function formatNumber(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—'
  const abs = Math.abs(value)
  if (abs >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(digits)}B`
  if (abs >= 1_000_000) return `${(value / 1_000_000).toFixed(digits)}M`
  if (abs >= 1_000) return `${(value / 1_000).toFixed(digits)}K`
  if (abs >= 100) return value.toFixed(0)
  if (abs >= 10) return value.toFixed(Math.min(digits, 1))
  return value.toFixed(digits)
}

export function formatBytes(bytes: number, digits = 2): string {
  if (!Number.isFinite(bytes) || bytes === 0) return '0 B'
  const sign = bytes < 0 ? '-' : ''
  let value = Math.abs(bytes)
  let unit = 0
  while (value >= 1024 && unit < BYTE_UNITS.length - 1) {
    value /= 1024
    unit += 1
  }
  return `${sign}${value.toFixed(digits)} ${BYTE_UNITS[unit]}`
}

export function formatRps(value: number): string {
  return `${formatNumber(value)} RPS`
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds)) return '—'
  if (seconds < 60) return `${seconds.toFixed(2)} s`
  if (seconds < 3600) return `${(seconds / 60).toFixed(2)} min`
  if (seconds < 86_400) return `${(seconds / 3600).toFixed(2)} h`
  return `${(seconds / 86_400).toFixed(2)} d`
}

export function formatPercent(ratio: number): string {
  return `${(ratio * 100).toFixed(3)}%`
}
