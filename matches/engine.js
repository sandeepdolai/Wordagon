import { words, shuffled } from '../src/content'

export const size = 10
const reveal = 520
const player = (key) => ({
  key,
  ready: false,
  pos: 0,
  hits: 0,
  since: 0,
  elapsed: 0,
  feedback: null,
  again: false,
})
export function create(room, key, seconds, now) {
  return {
    room,
    seconds,
    round: 1,
    players: [player(key)],
    phase: 'waiting',
    expires: now + (room.includes('-') ? 90000 : 600000),
    version: 0,
  }
}
export function join(match, key, now) {
  if (match.players.some((p) => p.key === key)) return
  if (match.phase !== 'waiting') throw Error('This room is full or closed.')
  match.players.push(player(key))
  match.phase = 'ready'
  match.expires = now + 120000
}
function launch(m, now) {
  m.phase = 'playing'
  m.start = now + 4000
  m.deck = shuffled(words)
    .slice(0, size)
    .map((w) => ({ ...w, gap: Math.floor(Math.random() * w.text.length) }))
  m.players = m.players.map((p) => ({ ...player(p.key), since: m.start }))
  m.expires = m.start + size * (m.seconds * 1000 + reveal) + 120000
}
function settle(m, p, guess, at) {
  const word = m.deck[p.pos]
  const correct = guess === word.text[word.gap]
  p.elapsed += at - p.since
  p.hits += Number(correct)
  p.feedback = { word: word.text, gap: word.gap, clue: word.clue, guess, correct }
  p.pos++
  p.since = at + reveal
}
function finish(m, now) {
  if (m.players.every((p) => p.pos === size)) {
    m.phase = 'done'
    m.expires = now + 120000
  }
}
// Catch up to server time even if both browsers slept through several words.
export function advance(m, now) {
  if (m.phase !== 'playing') return false
  let changed = false
  for (const p of m.players) {
    while (p.pos < size && now >= p.since + m.seconds * 1000) {
      settle(m, p, '', p.since + m.seconds * 1000)
      changed = true
    }
  }
  finish(m, now)
  return changed
}
export function action(m, index, msg, now) {
  const p = m.players[index]
  if (msg.action === 'leave') {
    if (m.phase !== 'done') m.phase = 'closed'
    m.left = index
    m.expires = now + 60000
    return true
  }
  if (msg.action === 'ready' && m.phase === 'ready' && !p.ready) {
    p.ready = true
    if (m.players.every((q) => q.ready)) launch(m, now)
    return true
  }
  if (
    msg.action === 'guess' &&
    m.phase === 'playing' &&
    msg.round === m.round &&
    p.pos === msg.pos &&
    p.pos < size &&
    now >= p.since &&
    typeof msg.letter === 'string' &&
    /^[A-Z]$/.test(msg.letter)
  ) {
    settle(m, p, msg.letter, now)
    finish(m, now)
    return true
  }
  if (
    msg.action === 'again' &&
    m.phase === 'done' &&
    m.left === undefined &&
    msg.round === m.round &&
    !p.again
  ) {
    p.again = true
    if (m.players.every((q) => q.again)) {
      m.round++
      launch(m, now)
    }
    return true
  }
  return false
}
// Never send the opponent's letters, a future word list or either seat key.
export function view(m, index, now) {
  const summary = (p) => ({
    pos: p.pos,
    hits: p.hits,
    ready: p.ready,
    elapsed: p.elapsed,
    again: p.again,
  })
  const me = m.players[index],
    other = m.players[1 - index]
  const w = m.phase === 'playing' && m.deck[me.pos]
  const puzzle = w
    ? { clue: w.clue, gap: w.gap, text: w.text.slice(0, w.gap) + '?' + w.text.slice(w.gap + 1) }
    : null
  return {
    room: m.room,
    version: m.version,
    round: m.round,
    now,
    expires: m.expires,
    start: m.start,
    phase: m.phase,
    seconds: m.seconds,
    me: summary(me),
    other: other && summary(other),
    left: m.left !== undefined,
    since: me.since,
    feedback: me.feedback,
    puzzle,
  }
}
