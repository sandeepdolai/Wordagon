// Run with node --test leaderboard/test.mjs on Node 24.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { build } from 'esbuild'

const bundle = await build({
  entryPoints: ['leaderboard/worker.ts'],
  bundle: true,
  format: 'esm',
  write: false,
})
const { default: worker } = await import(
  'data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64')
)
test('Only first guesses count, ties share rank, and the week changes on Monday UTC', async (t) => {
  const sql = new DatabaseSync(':memory:')
  t.after(() => sql.close())
  sql.exec(readFileSync(new URL('schema.sql', import.meta.url), 'utf8'))
  const DB = {
    prepare(text) {
      return {
        bind(...args) {
          return () => ({ results: sql.prepare(text).all(...args) })
        },
      }
    },
    batch(queries) {
      return queries.map((q) => q())
    },
  }
  const a = crypto.randomUUID(),
    b = crypto.randomUUID()
  const play = (key, path = 'board', data) =>
    worker.fetch(
      new Request('https://example.org/' + path, {
        method: data ? 'POST' : 'GET',
        headers: key ? { Authorization: 'Bearer ' + key } : {},
        body: JSON.stringify(data),
      }),
      { DB },
    )
  const board = async (key, previous = false) =>
    (await play(key, previous ? 'board?previous=1' : 'board')).json()
  const day = 86400000
  let now = Date.UTC(2026, 11, 26, 12)
  t.mock.method(Date, 'now', () => now)
  const guess = (id, letter) => play(id, 'play', [[Math.floor(now / day), 0, 3, letter]])
  assert.equal((await guess(null, 'F')).status, 403)
  assert.equal((await play(a, 'play', { xp: 2000 })).status, 400)
  await guess(a, 'F')
  await guess(a, 'F')
  await guess(b, 'Q')
  await guess(b, 'F')
  assert.equal((await board(a)).mine.xp, 10)
  assert.equal((await board(b)).mine, null)
  now += day
  await guess(b, 'F')
  assert.equal((await board(b)).mine.place, 1)
  assert.equal((await board(a)).mine.place, 1)
  await guess(a, 'F')
  assert.equal((await board(b)).mine.place, 2)
  now += day / 2
  assert.equal((await board(a)).size, 0)
  assert.equal((await board(a, true)).mine.xp, 20)
  await guess(a, 'F')
  assert.equal((await board(a)).mine.xp, 10)
  await play(a, 'leave', [])
  assert.equal((await board(a)).mine, null)
  assert.equal((await board(a, true)).mine, null)
  assert.equal((await board(b, true)).size, 1)
})
