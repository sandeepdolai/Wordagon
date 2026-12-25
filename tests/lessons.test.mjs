// Run with node --test tests/lessons.test.mjs
import assert from 'node:assert/strict'
import { test, after } from 'node:test'
import { createServer } from 'vite'
const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
})
after(async () => server.close())
const { packs, concepts, roman, kana } = await server.ssrLoadModule('/src/lessons.ts')
const { answered, nextCard, token, puzzle } = await server.ssrLoadModule('/src/study.ts')
const fresh = () => ({ lang: 'en', history: {}, days: [] })
test('Language packs, gap boundaries, punctuation and duplicate letters', () => {
  for (const pack of packs) {
    assert.equal(pack.entries.length, concepts.length)
    for (const [index, [word]] of pack.entries.entries())
      for (let level = 0; level < 3; level++) {
        const { letters, gaps, options } = puzzle(pack.id, index, level)
        assert.equal(letters.join(''), word)
        const length = letters.filter((c) => /\p{L}/u.test(c)).length
        assert.equal(
          gaps.length,
          Math.min(length, [1, length >= 7 ? 3 : 2, Math.max(3, Math.ceil(0.75 * length))][level]),
        )
        assert.equal(new Set(gaps).size, gaps.length)
        for (const i of gaps) {
          const c = letters[i]
          assert.match(c, /\p{L}/u)
          assert.ok(options.includes(c))
          options.splice(options.indexOf(c), 1)
          if (pack.id === 'ko') assert.match(c, /^[가-힣]$/)
          if (pack.id === 'ja') assert.match(c, /^[ぁ-ん]$/)
        }
      }
  }
  assert.equal(puzzle('es', 0, 0).letters[puzzle('es', 0, 0).gaps[0]], 'ó')
  assert.equal(kana.length, roman.length)
  assert.equal(kana.indexOf('つ'), roman.indexOf('tsu'))
})
test('Mistakes come back after one intervening card and language progress is isolated', () => {
  let data = answered(fresh(), 0, false, false)
  assert.equal(nextCard(data), 1)
  data = answered(data, 1, true, false)
  assert.equal(nextCard(data), 0)
  assert.equal(nextCard({ ...data, lang: 'fr' }), 0)
  assert.equal(data.days.length, 1)
})
test('Spelling needs a meaning quiz and another spelling check a day later', () => {
  const id = token('en', 0)
  let data = fresh()
  for (let i = 0; i < 4; i++) data = answered(data, i, true, false, 0)
  assert.equal(nextCard(data, 10), 0)
  assert.equal(data.history[id].stage, 1)
  data = answered(data, 0, true, true, 10)
  assert.equal(data.history[id].stage, 2)
  data = answered(data, 0, true, false, 11)
  assert.equal(data.history[id].stage, 2)
  assert.equal(nextCard(data, 86400011), 0)
  data = answered(data, 0, true, false, 86400011)
  assert.equal(data.history[id].stage, 3)
  data = answered(data, 0, false, false, 86400012)
  assert.equal(data.history[id].stage, 0)
})
