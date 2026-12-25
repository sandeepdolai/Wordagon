import { DurableObject } from 'cloudflare:workers'
import { action, advance, create, join, view } from './engine'
const site = 'https://sandeepdolai.github.io'
const cors = {
  'Access-Control-Allow-Origin': site,
  'Access-Control-Allow-Methods': 'POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
  'Cache-Control': 'no-store',
}
const reply = (obj, status = 200) => Response.json(obj, { headers: cors, status })
const error = (message, status = 400) => reply({ error: message }, status)
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
function code() {
  return Array.from(crypto.getRandomValues(new Uint8Array(6)), (x) => alphabet[x % 32]).join('')
}
const validRoom = /^(?:Q(?:[2-9]|[1-5][0-9]|60)-)?[A-HJ-NP-Z2-9]{6}$/
const validKey = /^[a-f0-9-]{36}$/
export default {
  async fetch(req, env) {
    if (req.headers.get('Origin') !== site) return error('Unsupported origin.', 403)
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
    const url = new URL(req.url)
    if (req.headers.get('Upgrade') === 'websocket') {
      const room = url.searchParams.get('room') || ''
      if (!validRoom.test(room)) return error('Invalid code.')
      return env.MATCH.getByName(room.split('-')[0]).fetch(req)
    }
    if (
      req.method !== 'POST' ||
      url.pathname !== '/play' ||
      Number(req.headers.get('Content-Length')) > 1024
    )
      return error('Invalid request.')
    const msg = await req.json().catch(() => null)
    if (!msg || typeof msg.key !== 'string' || !validKey.test(msg.key))
      return error('Invalid player.')
    if (msg.action === 'create' || msg.action === 'quick') {
      if (!Number.isInteger(msg.seconds) || msg.seconds < 2 || msg.seconds > 60)
        return error('Choose 2–60 seconds.')
      msg.room = msg.action === 'quick' ? 'Q' + msg.seconds + '-' + code() : code()
    } else if (typeof msg.room !== 'string' || !validRoom.test(msg.room))
      return error('Check the six-character room code.')
    if (msg.action === 'join' && msg.room.includes('-')) return error('Use a private room code.')
    const stub = env.MATCH.getByName(msg.room.split('-')[0])
    return stub.fetch('https://internal/', { method: 'POST', body: JSON.stringify(msg) })
  },
}

export class Match extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    this.db = ctx.storage.sql
    this.db.exec(
      'CREATE TABLE IF NOT EXISTS rooms (id TEXT PRIMARY KEY, expires INTEGER, waiting INTEGER, state TEXT)',
    )
  }
  read(room) {
    const row = this.db.exec('SELECT state FROM rooms WHERE id=?', room).toArray()[0]
    return row ? JSON.parse(row.state) : null
  }
  save(m, now) {
    m.version++
    this.db.exec(
      'INSERT OR REPLACE INTO rooms VALUES (?,?,?,?)',
      m.room,
      m.expires,
      Number(m.phase === 'waiting' && m.room.includes('-')),
      JSON.stringify(m),
    )
    if (m.version === 1) {
      // Continuous quick-match traffic can push the next idle alarm back.
      this.db.exec('DELETE FROM rooms WHERE expires<=?', now)
      this.ctx.storage.setAlarm(now + 90000)
    }
    for (const socket of this.ctx.getWebSockets(m.room)) {
      const { index, key } = socket.deserializeAttachment()
      if (!key || m.players[index]?.key !== key) {
        socket.close(1000, 'Expired')
        continue
      }
      try {
        socket.send(JSON.stringify(view(m, index, now)))
      } catch {}
    }
  }
  async alarm() {
    const now = Date.now()
    this.db.exec('DELETE FROM rooms WHERE expires<=?', now)
    const next = this.db.exec('SELECT min(expires) AS at FROM rooms').one().at
    if (next) await this.ctx.storage.setAlarm(next)
  }
  async fetch(req) {
    if (req.headers.get('Upgrade') === 'websocket') {
      const id = new URL(req.url).searchParams.get('room')
      const m = this.read(id)
      const key = req.headers.get('Sec-WebSocket-Protocol')?.split(',')[1]?.trim()
      const index = m?.players.findIndex((p) => p.key === key)
      if (!m || index < 0 || m.expires <= Date.now()) return error('Room unavailable.', 403)
      const pair = new WebSocketPair()
      const tag = id + ':' + index
      for (const old of this.ctx.getWebSockets(tag)) old.close(1000, 'Reconnected')
      pair[1].serializeAttachment({ index, key })
      this.ctx.acceptWebSocket(pair[1], [id, tag])
      const now = Date.now()
      if (advance(m, now)) this.save(m, now)
      else pair[1].send(JSON.stringify(view(m, index, now)))
      return new Response(null, {
        status: 101,
        webSocket: pair[0],
        headers: { 'Sec-WebSocket-Protocol': 'riko' },
      })
    }
    const msg = await req.json()
    const now = Date.now()
    let m = this.read(msg.room)
    let changed = false
    if (msg.action === 'quick') {
      const queue = this.db
        .exec('SELECT state FROM rooms WHERE waiting=1 AND expires>? LIMIT 1', now)
        .toArray()[0]
      if (queue) m = JSON.parse(queue.state)
      if (m && !m.players.some((p) => p.key === msg.key)) {
        join(m, msg.key, now)
        changed = true
      }
    }
    if (!m && ['quick', 'create'].includes(msg.action)) {
      m = create(msg.room, msg.key, msg.seconds, now)
      changed = true
    }
    if (!m || m.expires <= now) return error('Room expired or code not found.', 404)
    if (msg.action === 'join') {
      try {
        join(m, msg.key, now)
        changed = true
      } catch {
        return error('This room is full or closed.', 409)
      }
    }
    const index = m.players.findIndex((p) => p.key === msg.key)
    if (index < 0) return error('Room unavailable.', 403)
    const moved = advance(m, now)
    if (action(m, index, msg, now) || changed || moved) this.save(m, now)
    return reply(view(m, index, now))
  }
  // Sockets deliver snapshots only. Authenticated POSTs are the single input path.
  webSocketMessage(ws) {
    ws.close(1008, 'Updates only')
  }
  webSocketClose(ws, code, reason) {
    try {
      ws.close(code, reason)
    } catch {}
  }
  webSocketError(ws) {
    try {
      ws.close(1011, 'Network interrupted')
    } catch {}
  }
}
