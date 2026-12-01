/** Schema namespace / version prefix for all persisted keys. */
export const PERSISTENCE_SCHEMA_VERSION = 'sdb:v1' as const

export type PersistenceKey = `${typeof PERSISTENCE_SCHEMA_VERSION}:${string}`

export interface PersistedEnvelope<T> {
  version: typeof PERSISTENCE_SCHEMA_VERSION
  updatedAt: string
  data: T
}

function canUseLocalStorage(): boolean {
  try {
    return typeof localStorage !== 'undefined'
  } catch {
    return false
  }
}

/**
 * Builds a versioned storage key, e.g. `sdb:v1:calculator`.
 */
export function persistenceKey(suffix: string): PersistenceKey {
  const normalized = suffix.replace(/^:+/, '')
  return `${PERSISTENCE_SCHEMA_VERSION}:${normalized}`
}

/**
 * Saves a value under a versioned LocalStorage key.
 * Returns false when storage is unavailable or quota fails.
 */
export function savePersisted<T>(suffix: string, data: T): boolean {
  if (!canUseLocalStorage()) return false

  const envelope: PersistedEnvelope<T> = {
    version: PERSISTENCE_SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
    data,
  }

  try {
    localStorage.setItem(persistenceKey(suffix), JSON.stringify(envelope))
    return true
  } catch {
    return false
  }
}

/**
 * Loads and parses a versioned value. Returns `fallback` on missing data,
 * invalid JSON, schema mismatch, or storage errors.
 */
export function loadPersisted<T>(suffix: string, fallback: T): T {
  if (!canUseLocalStorage()) return fallback

  try {
    const raw = localStorage.getItem(persistenceKey(suffix))
    if (raw == null) return fallback

    const parsed: unknown = JSON.parse(raw)
    if (!isEnvelope<T>(parsed)) return fallback
    if (parsed.version !== PERSISTENCE_SCHEMA_VERSION) return fallback

    return parsed.data
  } catch {
    return fallback
  }
}

/**
 * Removes a single versioned key.
 */
export function removePersisted(suffix: string): void {
  if (!canUseLocalStorage()) return
  try {
    localStorage.removeItem(persistenceKey(suffix))
  } catch {
    // ignore
  }
}

/**
 * Clears all `sdb:v1:*` keys (and optionally any legacy keys matching prefix).
 */
export function resetPersisted(prefix: string = PERSISTENCE_SCHEMA_VERSION): void {
  if (!canUseLocalStorage()) return

  try {
    const keys: string[] = []
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i)
      if (key && key.startsWith(prefix)) keys.push(key)
    }
    for (const key of keys) {
      localStorage.removeItem(key)
    }
  } catch {
    // ignore
  }
}

function isEnvelope<T>(value: unknown): value is PersistedEnvelope<T> {
  if (typeof value !== 'object' || value === null) return false
  const record = value as Record<string, unknown>
  return (
    typeof record.version === 'string' &&
    typeof record.updatedAt === 'string' &&
    'data' in record
  )
}
