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
const { packs, deckFor, concepts, roman, kana, charts } = await server.ssrLoadModule('/src/lessons.ts')
const { answered, nextCard, token, puzzle } = await server.ssrLoadModule('/src/study.ts')
const { migrate, defaults, position, completeWord, dueReviews } =
  await server.ssrLoadModule('/src/study.ts')
const { startEnglish } = await server.ssrLoadModule('/src/lessons.ts')
const fresh = () => ({ lang: 'en', history: {}, days: [] })
test('Language packs, gap boundaries, punctuation and duplicate letters', () => {
  for (const pack of packs) {
    assert.equal(pack.entries.length, deckFor(pack.id).length)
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
test('Migrates previous mastery, scheduled recall and saved cards exactly once', () => {
  const legacy = {
    progress: 7,
    seen: ['JOYFUL', 'CURIOUS', 'PATIENT'],
    memory: {
      JOYFUL: { stage: 3, due: 0 },
      CURIOUS: { stage: 2, due: 95000 },
      PATIENT: { stage: 1, due: 0 },
    },
  }
  const data = migrate({ ...defaults, stars: ['en-plane'] }, legacy)
  assert.equal(data.history['en-0'].stage, 3)
  assert.equal(data.history['en-1'].due, 95000)
  assert.equal(position(data).at, 7)
  assert.deepEqual(data.stars, ['en-plane'])
  assert.equal(migrate(data, legacy), data)
  const spelled = answered(data, startEnglish + 2, true, false, 10)
  assert.equal(spelled.history['en-2'].stage, 2)
  assert.equal(spelled.history['en-2'].due, 86400010)
  assert.ok(!dueReviews(spelled, 11).includes(startEnglish + 2))
})
test('Journey and Flashcards share records, replay preserves unlocks, language paths stay independent', () => {
  const d = completeWord(answered(defaults, startEnglish, true, false), startEnglish)
  assert.equal(position(d).at, 1)
  const quizzed = answered({ ...d, mode: 'Flashcards' }, startEnglish, true, true)
  assert.equal(position(quizzed).at, 1)
  assert.equal(quizzed.history['en-0'].stage, 2)
  assert.equal(Object.keys(quizzed.history).length, 1)
  const other = completeWord({ ...d, lang: 'ja' }, 0)
  assert.equal(other.path.ja.at, 1)
  assert.equal(other.path.en.at, 1)
  const replay = completeWord({ ...d, path: { en: { at: 1, completed: 39 } } }, startEnglish + 1)
  assert.equal(position(replay).completed, 39)
})
test('Meaning quizzes only sample the current language deck', () => {
  for (const p of packs) {
    for (let i = 0; i < p.entries.length; i++) {
      const { meanings } = puzzle(p.id, i, 0)
      assert.equal(new Set(meanings).size, 3)
      assert.ok(meanings.includes(i))
      assert.ok(meanings.every((n) => !!p.entries[n]))
      assert.ok(p.entries[i].every(Boolean))
    }
  }
})
test('All six languages define two valid chart tabs with readings', () => {
  for (const pack of packs) {
    const pair = charts[pack.id]
    assert.ok(pair, 'Missing chart for ' + pack.id)
    assert.equal(pair.length, 2)
    for (const [label, cells] of pair) {
      assert.ok(label.length > 0 && label.length <= 10, 'Unexpected tab label: ' + label)
      const active = cells.filter((cell) => cell !== null)
      assert.ok(active.length >= 15)
      for (const [char, reading, say] of active) {
        assert.ok(char.length > 0)
        assert.ok(reading.length > 0)
        if (say !== undefined) assert.ok(say.length > 0)
      }
    }
  }
  assert.equal(charts.ja[0][1].length, kana.length)
  assert.equal(charts.ja[1][1][0][0], 'ア')
  assert.ok(charts.ko[1][1].some((cell) => cell?.[0] === '가' && cell?.[1] === 'ga'))
  assert.ok(charts.es[0][1].some((cell) => cell?.[0] === 'Ñ'))
  assert.ok(charts.de[0][1].some((cell) => cell?.[0] === 'ß'))
})
