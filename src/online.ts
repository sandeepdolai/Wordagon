import { useEffect, useRef, useState } from 'react'
import type { Word } from './content'

const host = 'rikoword-duels.heartstrings.workers.dev'
const slot = 'rikoword-duel-v1'
export const invite = () =>
  /^#room=([A-HJ-NP-Z2-9]{6})$/i.exec(location.hash)?.[1].toUpperCase() || ''
export type Seat = { room: string; key: string }
type Player = { pos: number; hits: number; ready: boolean; elapsed: number; again: boolean }
type Snapshot = {
  room: string
  version: number
  round: number
  now: number
  expires: number
  start: number
  phase: 'waiting' | 'ready' | 'playing' | 'done' | 'closed'
  seconds: number
  me: Player
  other?: Player
  left: boolean
  since: number
  feedback: { word: string; gap: number; clue: string; guess: string; correct: boolean } | null
  puzzle: Word | null
}
export type Session = Seat & { initial?: Snapshot; latency?: number }
export function saved(): Session | null {
  try {
    const data = JSON.parse(sessionStorage.getItem(slot) || 'null')
    return data?.room && data?.key && (!invite() || invite() === data.room) ? data : null
  } catch {
    return null
  }
}
function remember(seat: Seat | null) {
  try {
    if (seat) sessionStorage.setItem(slot, JSON.stringify({ room: seat.room, key: seat.key }))
    else sessionStorage.removeItem(slot)
  } catch {}
}
class MatchError extends Error {}
async function send(msg: object) {
  const abort = new AbortController()
  const timeout = setTimeout(() => abort.abort(), 12000)
  const start = performance.now()
  try {
    const r = await fetch('https://' + host + '/play', {
      method: 'POST',
      body: JSON.stringify(msg),
      signal: abort.signal,
      referrerPolicy: 'no-referrer',
      cache: 'no-store',
      credentials: 'omit',
      keepalive: true,
    })
    const data = await r.json()
    if (!r.ok) throw new MatchError(data.error || 'This match is unavailable.')
    return { data: data as Snapshot, latency: Math.min(1200, (performance.now() - start) / 2) }
  } finally {
    clearTimeout(timeout)
  }
}
export async function connect(
  action: 'create' | 'quick' | 'join',
  seconds: number,
  room: string,
): Promise<Session> {
  const key = crypto.randomUUID()
  try {
    const { data, latency } = await send({ action, key, seconds, room })
    return { key, room: data.room, initial: data, latency }
  } catch (e) {
    throw new Error(
      e instanceof MatchError ? e.message : 'Couldn’t connect. Check your internet and try again.',
    )
  }
}
export function abandon({ key, room }: Seat) {
  void send({ key, room, action: 'leave' }).catch(() => {})
}
export function useMatch(session: Session, close: () => void) {
  const { room, key } = session
  const [state, set] = useState(session.initial)
  const [offline, disconnected] = useState(false)
  const [fatal, fail] = useState('')
  const [busy, block] = useState(false)
  const [now, tick] = useState(session.initial?.now || 0)
  const current = useRef(state)
  const run = useRef<(action: string, letter?: string) => void>(() => {})
  const running = useRef(true)
  useEffect(() => {
    remember({ key, room })
    running.current = true
    let alive = true,
      socket: WebSocket | undefined
    let origin = (session.initial?.now || 0) + (session.latency || 0) - performance.now()
    let lastCheck = performance.now(),
      lastSocket = 0,
      checking = false,
      pending = false,
      deadlineChecked = 0
    function accept(s: Snapshot, latency?: number) {
      if (!alive || s.room !== room || s.version < (current.current?.version || 0)) return
      if (latency !== undefined) origin = s.now + latency - performance.now()
      else if (!current.current || s.now > performance.now() + origin)
        origin = s.now - performance.now()
      lastCheck = performance.now()
      current.current = s
      tick(performance.now() + origin)
      set(s)
      disconnected(false)
    }
    function stop(message: string) {
      if (!alive) return
      alive = false
      socket?.close()
      remember(null)
      fail(message)
    }
    async function request(action: string, letter?: string) {
      if (!alive) return
      const refresh = action === 'view'
      if (refresh ? checking : pending) return
      if (refresh) checking = true
      else {
        pending = true
        block(true)
      }
      const s = current.current
      try {
        const { data, latency } = await send({
          room,
          key,
          action,
          round: s?.round,
          pos: s?.me.pos,
          letter,
        })
        accept(data, latency)
      } catch (e) {
        if (!alive) return
        if (e instanceof MatchError) stop(e.message)
        else {
          disconnected(true)
          lastCheck = performance.now()
        }
      } finally {
        if (refresh) checking = false
        else {
          pending = false
          if (alive) block(false)
        }
      }
    }
    run.current = request
    function subscribe() {
      lastSocket = performance.now()
      try {
        const ws = new WebSocket('wss://' + host + '/?room=' + room, ['riko', key])
        socket = ws
        ws.onmessage = (e) => {
          if (ws === socket) accept(JSON.parse(e.data))
        }
        ws.onclose = () => {
          if (ws === socket) {
            socket = undefined
            lastCheck = -Infinity
          }
        }
      } catch {
        socket = undefined
      }
    }
    function refresh() {
      if (alive) void request('view')
    }
    function update() {
      if (!alive) return
      const t = performance.now(),
        at = t + origin,
        s = current.current
      if (s) tick(at)
      if (!socket && t - lastSocket > 20000) subscribe()
      if (checking || pending) return
      if (s && at >= s.expires) {
        if (s.phase !== 'done' && s.phase !== 'closed') stop('This match has expired.')
        else if (s.phase === 'done' && !s.left) {
          current.current = { ...s, left: true }
          set(current.current)
        }
        return
      }
      if (s?.phase === 'closed' || (s?.phase === 'done' && s.left)) return
      // At either player's deadline the server decides whether a guess beat the clock.
      const deadline = s?.phase === 'playing' && s.me.pos < 10 ? s.since + s.seconds * 1000 : 0
      if (deadline && at >= deadline && t - deadlineChecked > 600) {
        deadlineChecked = t
        refresh()
      } else if (t - lastCheck > (socket?.readyState === 1 ? 9000 : 1500)) refresh()
    }
    subscribe()
    if (!current.current) refresh()
    const timer = setInterval(update, 80)
    window.addEventListener('online', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      alive = false
      running.current = false
      clearInterval(timer)
      socket?.close()
      window.removeEventListener('online', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [room, key])
  function exit() {
    if (!running.current) return
    running.current = false
    if (!fatal) abandon(session)
    remember(null)
    close()
  }
  return {
    state,
    now,
    busy,
    offline,
    fatal,
    exit,
    act: (action: string, letter?: string) => run.current(action, letter),
  }
}
