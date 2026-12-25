import { words, type Word } from './content'

const api = 'https://rikoword-leaderboard.heartstrings.workers.dev'
const accountKey = 'rikoword-leaderboard-v1'
const dayMs = 86400000
type Attempt = [number, number, number, string]
type Member = { key: string; queue: Attempt[]; day: number; seen: number[] }
export type Board = {
  start: number
  end: number
  now: number
  size: number
  alias: string
  mine: { xp: number; place: number } | null
  leaders: { alias: string; xp: number; self: number }[]
}

function member(): Member | null {
  try {
    const value = JSON.parse(localStorage.getItem(accountKey) || 'null')
    return typeof value?.key === 'string' && Array.isArray(value.queue) && Array.isArray(value.seen)
      ? value
      : null
  } catch {
    return null
  }
}
export const joined = () => !!member()
export function join() {
  if (!joined())
    localStorage.setItem(
      accountKey,
      JSON.stringify({ key: crypto.randomUUID(), queue: [], seen: [], day: 0 }),
    )
}
async function request(path: string, key?: string, answers?: Attempt[]) {
  const abort = new AbortController()
  const timeout = setTimeout(() => abort.abort(), 15000)
  try {
    const response = await fetch(api + path, {
      method: answers ? 'POST' : 'GET',
      cache: 'no-store',
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: abort.signal,
      keepalive: !!answers,
      headers: {
        ...(key ? { Authorization: 'Bearer ' + key } : {}),
        ...(answers ? { 'Content-Type': 'application/json' } : {}),
      },
      body: answers ? JSON.stringify(answers) : undefined,
    })
    if (response.status === 409) return { expired: true }
    if (!response.ok) throw new Error('Standings unavailable')
    return await response.json()
  } finally {
    clearTimeout(timeout)
  }
}

// Save the first letter even if it's wrong. The server enforces the daily limit
// independently, including when the browser retries a batch after losing signal.
let syncing: Promise<void> | undefined
async function drain() {
  for (;;) {
    const m = member()
    if (!m?.queue.length) return
    const batch = m.queue.filter((row) => row[0] === m.queue[0][0]).slice(0, 20)
    await request('/play', m.key, batch)
    const latest = member()
    if (!latest || latest.key !== m.key) return
    latest.queue = latest.queue.filter(
      (row) => !batch.some((sent) => sent[0] === row[0] && sent[1] === row[1]),
    )
    localStorage.setItem(accountKey, JSON.stringify(latest))
  }
}
function sync() {
  return (syncing ??= drain().finally(() => {
    syncing = undefined
  }))
}
function retry() {
  void sync().catch(() => {})
}
window.addEventListener('online', retry)
window.addEventListener('pagehide', retry)
if (member()?.queue.length) retry()

export function firstGuess(word: Word, letter: string) {
  const m = member()
  if (!m) return
  const day = Math.floor(Date.now() / dayMs)
  if (m.day !== day) {
    m.day = day
    m.seen = []
    m.queue = m.queue.filter((row) => row[0] === day)
  }
  const index = words.findIndex((w) => w.text === word.text)
  if (index < 0 || m.seen.includes(index)) return
  m.seen.push(index)
  m.queue.push([day, index, word.gap, letter])
  try {
    localStorage.setItem(accountKey, JSON.stringify(m))
    retry()
  } catch {}
}
export async function standings(previous: boolean): Promise<Board> {
  await sync()
  return request(previous ? '/board?previous=1' : '/board', member()?.key)
}
export async function leave() {
  const m = member()
  if (!m) return
  await syncing?.catch(() => {})
  await request('/leave', m.key, [])
  localStorage.removeItem(accountKey)
}
