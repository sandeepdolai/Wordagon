import { words } from '../src/content'
const origin = 'https://sandeepdolai.github.io'
const dayMs = 86400000
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, Content-Type',
  'Access-Control-Max-Age': '86400',
  'Cache-Control': 'no-store',
}
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers })
const colors = [
  'Golden',
  'Ruby',
  'Indigo',
  'Blue',
  'Silver',
  'Amber',
  'Coral',
  'Emerald',
  'Jade',
  'Scarlet',
  'Mint',
  'Pearl',
  'Aqua',
  'Violet',
  'Teal',
  'Rose',
]
const animals = [
  'Falcon',
  'Lynx',
  'Otter',
  'Fox',
  'Robin',
  'Panda',
  'Koala',
  'Swan',
  'Wolf',
  'Tiger',
  'Whale',
  'Owl',
  'Hawk',
  'Lion',
  'Orca',
  'Finch',
]

async function identify(key: string) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key)))
  const player = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  const alias =
    colors[bytes[0] % 16] + ' ' + animals[bytes[1] % 16] + ' ' + player.slice(4, 8).toUpperCase()
  return { player, alias }
}
export default {
  async fetch(request: Request, env: { DB: D1Database }) {
    const { pathname, searchParams } = new URL(request.url)
    if (request.headers.get('Origin') && request.headers.get('Origin') !== origin)
      return reply({}, 403)
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    const key = request.headers.get('Authorization')?.match(/^Bearer ([a-f0-9-]{36})$/)?.[1]
    const { player, alias } = key ? await identify(key) : { player: '', alias: '' }
    const now = Date.now()
    const day = Math.floor(now / dayMs)
    const current = day - ((day + 3) % 7)
    const db = env.DB
    const q = (sql: string, ...args: (string | number)[]) => db.prepare(sql).bind(...args)
    if (pathname === '/board' && request.method === 'GET') {
      const week = current - (searchParams.get('previous') === '1' ? 7 : 0)
      const [leaders, stats, mine] = await db.batch([
        q(
          'SELECT alias, xp, player = ? AS self FROM standings WHERE week=? AND xp>0 ORDER BY xp DESC, alias, player LIMIT 50',
          player,
          week,
        ),
        q('SELECT count(*) AS size FROM standings WHERE week=? AND xp>0', week),
        q(
          'SELECT xp, 1+(SELECT count(*) FROM standings WHERE week=? AND xp>s.xp) AS place FROM standings s WHERE week=? AND player=? AND xp>0',
          week,
          week,
          player,
        ),
      ])
      return reply({
        now,
        start: week * dayMs,
        end: (week + 7) * dayMs,
        alias,
        leaders: leaders.results,
        size: stats.results[0].size,
        mine: mine.results[0] || null,
      })
    }
    if (!player || request.method !== 'POST') return reply({}, 403)
    if (pathname === '/leave') {
      await db.batch(
        ['standings', 'attempts'].map((table) =>
          q(
            'DELETE FROM ' + table + ' WHERE week IN (?,?) AND player=?',
            current,
            current - 7,
            player,
          ),
        ),
      )
      return reply({ ok: true })
    }
    if (pathname !== '/play' || Number(request.headers.get('content-length')) > 4096)
      return reply({}, 400)
    const data = await request.json().catch(() => null)
    if (!Array.isArray(data) || data.length < 1 || data.length > 20) return reply({}, 400)
    const actions = [
      q(
        'INSERT OR IGNORE INTO standings (week, player, alias) VALUES (?,?,?)',
        current,
        player,
        alias,
      ),
    ]
    for (const item of data) {
      if (!Array.isArray(item) || item.length !== 4) return reply({}, 400)
      const [date, index, gap, letter] = item
      if (date !== day) return reply({ day }, 409)
      const word = words[index]
      if (
        !Number.isInteger(index) ||
        !word ||
        !Number.isInteger(gap) ||
        gap < 0 ||
        gap >= word.text.length ||
        typeof letter !== 'string' ||
        !/^[A-Z]$/.test(letter)
      )
        return reply({}, 400)
      actions.push(
        q(
          'INSERT OR IGNORE INTO attempts VALUES(?,?,?,?,?)',
          current,
          player,
          day,
          index,
          word.text[gap] === letter ? 10 : 0,
        ),
      )
    }
    // Each daily word can fire the scoring trigger only once, even across retries.
    actions.push(
      q('DELETE FROM attempts WHERE week<?', current - 7),
      q('DELETE FROM standings WHERE week<?', current - 7),
    )
    const [score] = (
      await db.batch([
        ...actions,
        q('SELECT xp FROM standings WHERE week=? AND player=?', current, player),
      ])
    ).slice(-1)
    return reply({ xp: score.results[0].xp })
  },
}
