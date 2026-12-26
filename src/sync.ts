// Pure merge helpers for local and cloud RikoWord study records.
export type SyncedRecall = {
  meaningKnown?: boolean
  stage: number
  due: number
  turn: number
  miss: boolean
  tries: number
}
export type SyncedStudy = {
  mode: 'Flashcards' | 'Journey'
  path: Record<string, { at: number; completed: number }>
  feedback: boolean
  lang: string
  level: number
  size: number
  audio: boolean
  voice: Record<string, string>
  stars: string[]
  history: Record<string, SyncedRecall>
  days: number[]
  readings: boolean
  katakana: boolean
  native?: string
  shields?: number
  shieldAt?: number
  freezes?: number
}
export type SyncedStats = {
  best: number
  matches: number
  wins: number
  seconds: number
  opponent: number
  light: boolean
}

function pickRecall(a: SyncedRecall | undefined, b: SyncedRecall | undefined): SyncedRecall | undefined {
  if (!a) return b
  if (!b) return a
  if (a.tries !== b.tries) return a.tries > b.tries ? a : b
  if (a.stage !== b.stage) return a.stage > b.stage ? a : b
  return a.due >= b.due ? a : b
}

export function mergeStudyData(local: SyncedStudy, remote: Partial<SyncedStudy> | undefined): SyncedStudy {
  if (!remote) return local
  const path: Record<string, { at: number; completed: number }> = {}
  const pathKeys = new Set([...Object.keys(remote.path || {}), ...Object.keys(local.path || {})])
  for (const k of pathKeys) {
    const l = local.path?.[k]
    const r = remote.path?.[k]
    if (l && r) {
      path[k] = {
        at: Math.max(l.at || 0, r.at || 0),
        completed: Math.max(l.completed || 0, r.completed || 0),
      }
    } else if (l || r) {
      path[k] = { at: (l || r)!.at || 0, completed: (l || r)!.completed || 0 }
    }
  }
  const history: Record<string, SyncedRecall> = {}
  const tokens = new Set([...Object.keys(remote.history || {}), ...Object.keys(local.history || {})])
  for (const t of tokens) {
    const chosen = pickRecall(local.history?.[t], remote.history?.[t])
    if (chosen) history[t] = chosen
  }
  const stars = Array.from(new Set([...(remote.stars || []), ...(local.stars || [])]))
  const days = Array.from(new Set([...(remote.days || []), ...(local.days || [])])).sort(
    (a, b) => a - b,
  )
  return {
    ...local,
    voice: { ...(remote.voice || {}), ...(local.voice || {}) },
    path,
    history,
    stars,
    days,
  }
}

export function mergeProfileStats<T extends SyncedStats>(
  local: T,
  remote: Partial<SyncedStats> | undefined,
): T {
  if (!remote) return local
  return {
    ...local,
    best: Math.max(local.best || 0, remote.best || 0),
    matches: Math.max(local.matches || 0, remote.matches || 0),
    wins: Math.max(local.wins || 0, remote.wins || 0),
  }
}
