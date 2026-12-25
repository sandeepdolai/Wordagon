import { test } from 'node:test'
import assert from 'node:assert/strict'
import { build } from 'esbuild'

const bundle = await build({
  entryPoints: ['matches/engine.js'],
  bundle: true,
  format: 'esm',
  write: false,
})
const { create, join, action, advance, view } = await import(
  'data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64')
)
function pair() {
  const match = create('ABCDEF', 'alice', 5, 0)
  join(match, 'bob', 1)
  action(match, 0, { action: 'ready' }, 12)
  assert.equal(match.phase, 'ready')
  action(match, 1, { action: 'ready' }, 15)
  return match
}
test('Only the two seats see a masked word, with independent timers and one guess each', () => {
  const m = pair()
  assert.throws(() => join(m, 'third', 10))
  const a = view(m, 0, m.start),
    b = view(m, 1, m.start)
  assert.deepEqual(a.puzzle, b.puzzle)
  assert.equal(a.puzzle.text[a.puzzle.gap], '?')
  assert.ok(!('key' in a.other) && !('key' in a.me) && !('deck' in a))
  const first = m.deck[0]
  const guess = { action: 'guess', round: 1, pos: 0, letter: first.text[first.gap] }
  assert.equal(action(m, 0, guess, m.start - 1), false)
  assert.equal(action(m, 0, guess, m.start + 1000), true)
  assert.equal(action(m, 0, guess, m.start + 1050), false)
  const opponent = view(m, 1, m.start + 1001)
  assert.equal(opponent.other.hits, 1)
  assert.equal(opponent.me.pos, 0)
  assert.equal(opponent.feedback, null)
  assert.equal(opponent.since, m.start)
  advance(m, m.start + 5000)
  assert.equal(m.players[1].pos, 1)
  assert.equal(m.players[1].hits, 0)
  assert.equal(m.players[0].pos, 1)
  assert.equal(m.players[0].elapsed, 1000)
  assert.equal(m.players[1].elapsed, 5000)
  assert.equal(action(m, 1, guess, m.start + 5100), false)
})
test('Timeout recovery, rematch agreement and old-round rejection', () => {
  const m = pair()
  advance(m, 75000)
  assert.equal(m.phase, 'done')
  for (const p of m.players) {
    assert.equal(p.pos, 10)
    assert.equal(p.elapsed, 50000)
  }
  action(m, 1, { action: 'again', round: 1 }, 76000)
  assert.equal(m.phase, 'done')
  action(m, 0, { action: 'again', round: 1 }, 77000)
  assert.equal(m.round, 2)
  assert.equal(m.phase, 'playing')
  assert.equal(action(m, 0, { action: 'guess', round: 1, pos: 0, letter: 'A' }, 82000), false)
  assert.equal(m.players[0].pos, 0)
  action(m, 1, { action: 'leave' }, 82200)
  assert.equal(m.phase, 'closed')
})
