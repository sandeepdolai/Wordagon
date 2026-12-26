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
const { mergeStudyData, mergeProfileStats } = await server.ssrLoadModule('/src/sync.ts')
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
  const other = completeWord({ ...d, lang: 'ja' }, startEnglish)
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
test('Cloud sync merges local and remote progress without losing words, stars, days, or stats', () => {
  const local = {
    ...defaults,
    lang: 'es',
    stars: ['es-plane'],
    days: [20400],
    path: { en: { at: 4, completed: 4 }, es: { at: 2, completed: 2 } },
    history: {
      'en-plane': { stage: 1, due: 0, turn: 4, miss: false, tries: 1 },
      'es-plane': { stage: 1, due: 0, turn: 3, miss: false, tries: 1 },
    },
  }
  const remote = {
    stars: ['en-apple', 'es-plane'],
    days: [20399, 20400],
    path: { en: { at: 7, completed: 10 } },
    history: {
      'en-plane': { stage: 3, due: 900000, turn: 9, miss: false, tries: 3 },
      'en-apple': { stage: 2, due: 86400000, turn: 6, miss: false, tries: 2 },
    },
  }
  const merged = mergeStudyData(local, remote)
  assert.equal(merged.lang, 'es')
  assert.deepEqual(merged.stars.sort(), ['en-apple', 'es-plane'])
  assert.deepEqual(merged.days, [20399, 20400])
  assert.deepEqual(merged.path.en, { at: 7, completed: 10 })
  assert.deepEqual(merged.path.es, { at: 2, completed: 2 })
  assert.equal(merged.history['en-plane'].stage, 3)
  assert.equal(merged.history['en-apple'].stage, 2)
  assert.equal(merged.history['es-plane'].stage, 1)
  const stats = mergeProfileStats(
    { best: 9, matches: 2, wins: 1, seconds: 10, opponent: 1, light: true },
    { best: 14, matches: 1, wins: 3, seconds: 5, opponent: 2, light: false },
  )
  assert.equal(stats.best, 14)
  assert.equal(stats.matches, 2)
  assert.equal(stats.wins, 3)
  assert.equal(stats.light, true)
})
test('Mistake shields start at 5, recharge over time or via review, and Plus protects missed days', async () => {
  const { currentShields, spendShield, earnShield, streakInfo, maxShields, shieldRegenMs } =
    await server.ssrLoadModule('/src/study.ts')
  let state = { ...defaults }
  assert.equal(currentShields(state, 1000).count, maxShields)
  for (let i = 0; i < 5; i++) state = spendShield(state, 1000)
  assert.equal(currentShields(state, 1000).count, 0)
  // Cannot go below 0
  state = spendShield(state, 1000)
  assert.equal(currentShields(state, 1000).count, 0)
  // Regenerates 1 shield after 30 minutes
  assert.equal(currentShields(state, 1000 + shieldRegenMs).count, 1)
  // Review practice earns +1 immediately
  state = earnShield(state, 1, 1000)
  assert.equal(currentShields(state, 1000).count, 1)
  // Missed yesterday breaks free streak (0 freezes), but Plus auto-freezes it
  const today = 20500
  const days = [today - 4, today - 3, today - 2]
  assert.equal(streakInfo(days, false, 0, today).streak, 0)
  const plusStreak = streakInfo(days, true, 0, today)
  assert.equal(plusStreak.streak, 3)
  assert.equal(plusStreak.protectedGap, true)
})
test('All 6 Tier-1 First Languages define clues, examples, chapters, and UI text for all 112 concepts', async () => {
  const { localePacks, conceptText, chapterName, t, nativeOptions } =
    await server.ssrLoadModule('/src/locales/index.ts')
  assert.deepEqual(
    nativeOptions.map((n) => n.id),
    ['en', 'es', 'fr', 'de', 'ja', 'ko'],
  )
  for (const opt of nativeOptions) {
    const loc = localePacks[opt.id]
    assert.equal(loc.sharedClues.length, 12)
    assert.equal(loc.journey.length, 100)
    assert.equal(loc.chapters.length, 10)
    assert.ok(t(opt.id, 'learn').length > 0)
    assert.ok(chapterName(opt.id, 0).length > 0)
    for (let i = 0; i < concepts.length; i++) {
      const entry = conceptText(opt.id, i)
      assert.ok(entry.word.length > 0, `Missing word for ${opt.id} #${i}`)
      assert.ok(entry.clue.length > 0, `Missing clue for ${opt.id} #${i}`)
      assert.ok(entry.example.length > 0, `Missing example for ${opt.id} #${i}`)
    }
  }
  assert.equal(conceptText('es', 0).word, 'avión')
  assert.equal(conceptText('ja', 12).word, 'うれしい')
})
test('Native phonetic guides cover all 112 English words and all 12 shared words for every First Language pair', async () => {
  const { nativePronunciation, nativeOptions } = await server.ssrLoadModule('/src/locales/index.ts')
  for (const pack of packs) {
    for (const nat of nativeOptions) {
      for (let i = 0; i < pack.entries.length; i++) {
        const guide = nativePronunciation(nat.id, pack.id, i)
        if (nat.id === pack.id) {
          assert.equal(guide, '')
        } else {
          assert.ok(guide.length > 0, `Missing phonetic guide for native=${nat.id}, target=${pack.id}, #${i}`)
        }
      }
    }
  }
  assert.equal(nativePronunciation('de', 'en', 0), 'är-plehn')
  assert.equal(nativePronunciation('ja', 'en', 0), 'エアプレイン')
  assert.equal(nativePronunciation('ko', 'en', 0), '에어플레인')
  assert.equal(nativePronunciation('en', 'ja', 0), 'hee-koh-kee')
})
test('All charts and word entries use plain readable pronunciations without IPA and localize by First Language', async () => {
  const { chartReading, nativeOptions } = await server.ssrLoadModule('/src/locales/index.ts')
  for (const pack of packs) {
    for (const [, reading] of pack.entries) {
      assert.ok(!/^\/.*\/$/.test(reading), `Found raw IPA in ${pack.id}: ${reading}`)
    }
    const pair = charts[pack.id]
    pair.forEach(([, cells], tabIdx) => {
      cells.forEach((cell, cellIdx) => {
        if (!cell) return
        const [, reading] = cell
        assert.ok(!/^\/.*\/$/.test(reading), `Found raw IPA in chart ${pack.id}[${tabIdx}]: ${reading}`)
        for (const nat of nativeOptions) {
          const localized = chartReading(nat.id, pack.id, tabIdx, cellIdx, reading)
          assert.ok(
            localized.length > 0,
            `Empty chartReading for native=${nat.id}, target=${pack.id}[${tabIdx}][${cellIdx}]`,
          )
        }
      })
    })
  }
  assert.equal(chartReading('en', 'en', 0, 0, 'ay'), 'ay')
  assert.equal(chartReading('ja', 'en', 0, 0, 'ay'), 'エイ')
  assert.equal(chartReading('ko', 'en', 0, 22, 'dubl-yu'), '더블유')
  assert.equal(chartReading('de', 'en', 0, 6, 'jee'), 'dschih')
})
test('Duolingo-style exercise rotation builds valid sentence word-banks and 4-pair rounds', async () => {
  const { sentencePuzzle, pairsPuzzle, exerciseFor } = await server.ssrLoadModule('/src/study.ts')
  const s = sentencePuzzle('en', 0)
  assert.ok(s && s.answer.length >= 4)
  assert.equal(s.tiles.length, s.answer.length + 2)
  for (const tok of s.answer) assert.ok(s.tiles.includes(tok))
  // Japanese sentences without spaces fall back cleanly instead of creating a 1-tile sentence
  assert.equal(sentencePuzzle('ja', 0), null)
  assert.equal(exerciseFor('ja', 0, false, false, 1), 'pairs')
  assert.equal(exerciseFor('en', 0, false, false, 0), 'spell')
  assert.equal(exerciseFor('en', 0, false, false, 1), 'sentence')
  assert.equal(exerciseFor('en', 0, false, false, 2), 'pairs')
  assert.equal(exerciseFor('en', 0, true, false, 1), 'meaning')
  const p = pairsPuzzle('es', 0)
  assert.equal(p.left.length, 4)
  assert.equal(p.right.length, 4)
  assert.ok(p.left.includes(0) && p.right.includes(0))
  assert.deepEqual([...p.left].sort((a, b) => a - b), [...p.right].sort((a, b) => a - b))
})
test('All 6 languages provide 112 words, 10 Journey levels, and 3-tier fluency roadmaps', async () => {
  const { journeyPlan } = await server.ssrLoadModule('/src/lessons.ts')
  const { getFluencyRoadmap } = await server.ssrLoadModule('/src/fluency.ts')
  for (const pack of packs) {
    assert.equal(pack.entries.length, 112, `Expected 112 words for ${pack.id}`)
    const plan = journeyPlan(pack.id)
    assert.equal(plan.start, 12)
    assert.equal(plan.length, 100)
    assert.equal(plan.levels, 10)
    const roadmap = getFluencyRoadmap(pack.id)
    assert.equal(roadmap.tiers.length, 3)
    assert.equal(roadmap.tiers[0].targetWords, 3000)
    assert.equal(roadmap.tiers[1].targetWords, 6000)
    assert.equal(roadmap.tiers[2].targetWords, 10000)
  }
  assert.equal(getFluencyRoadmap('ja').tiers[0].note, 'JLPT N3')
  assert.equal(getFluencyRoadmap('ko').tiers[0].note, 'TOPIK 3–4')
})

