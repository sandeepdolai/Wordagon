import { useEffect, useState } from 'react'
import { shuffled, words } from './content'
import { concepts, packs, deckFor, startEnglish, journeyPlan } from './lessons'

type Recall = {
  meaningKnown?: boolean
  stage: number
  due: number
  turn: number
  miss: boolean
  tries: number
}
type Data = {
  mode: 'Flashcards' | 'Journey'
  path: Record<string, { at: number; completed: number }>
  feedback: boolean
  lang: string
  level: number
  size: number
  audio: boolean
  voice: Record<string, string>
  stars: string[]
  history: Record<string, Recall>
  days: number[]
  readings: boolean
  katakana: boolean
  native?: string
  shields?: number
  shieldAt?: number
  freezes?: number
}
export const defaults: Data = {
  mode: 'Flashcards',
  path: {},
  feedback: false,
  lang: 'en',
  level: 0,
  size: 100,
  audio: true,
  voice: {},
  stars: [],
  history: {},
  days: [],
  readings: true,
  katakana: false,
  native: 'en',
  shields: 5,
  shieldAt: 0,
  freezes: 1,
}
export const maxShields = 5
export const shieldRegenMs = 30 * 60 * 1000
const key = 'rikoword-study-v1'
const day = 86400000
function localDay() {
  const d = new Date()
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / day
}
type Legacy = {
  progress: number
  seen: string[]
  memory: Record<string, { stage: number; due: number }>
}
export function migrate(data: Data, legacy: Legacy): Data {
  if (data.path.en) return data
  const history = { ...data.history }
  for (const [i, w] of words.entries()) {
    if (!legacy.seen.includes(w.text) && i >= legacy.progress) continue
    const id = token('en', startEnglish + i)
    const r = legacy.memory[w.text]
    // Original stage 1 meant meaning passed, stage 2 added spelling.
    history[id] ??= {
      stage: r && r.stage >= 2 ? r.stage : 0,
      meaningKnown: r?.stage === 1,
      due: r?.due || 0,
      turn: 0,
      tries: 1,
      miss: false,
    }
  }
  return {
    ...data,
    history,
    path: { ...data.path, en: { at: legacy.progress, completed: legacy.progress } },
  }
}
export function position(data: Data) {
  const plan = journeyPlan(data.lang)
  const path = data.path[data.lang] || { at: 0, completed: 0 }
  return { ...plan, ...path, chapter: Math.min(plan.levels - 1, Math.floor(path.at / plan.size)) }
}
export function completeWord(data: Data, i: number) {
  const { start, at, completed, length } = position(data)
  if (i !== start + at || at >= length) return data
  return {
    ...data,
    path: { ...data.path, [data.lang]: { at: at + 1, completed: Math.max(at + 1, completed) } },
  }
}
export function dueReviews(data: Data, now = Date.now()) {
  return deckFor(data.lang)
    .map((_, i) => i)
    .filter((i) => {
      const r = data.history[token(data.lang, i)]
      return r && (r.stage < 2 || r.due <= now)
    })
}
export function currentShields(data: Pick<Data, 'shields' | 'shieldAt'>, now = Date.now()) {
  const base =
    typeof data.shields === 'number' ? Math.max(0, Math.min(maxShields, data.shields)) : maxShields
  const at = typeof data.shieldAt === 'number' ? data.shieldAt : 0
  if (base >= maxShields || at <= 0) return { count: maxShields, max: maxShields, nextInMs: 0 }
  const elapsed = Math.max(0, now - at)
  const recovered = Math.floor(elapsed / shieldRegenMs)
  const count = Math.min(maxShields, base + recovered)
  const nextInMs = count >= maxShields ? 0 : shieldRegenMs - (elapsed % shieldRegenMs)
  return { count, max: maxShields, nextInMs }
}
export function spendShield(data: Data, now = Date.now()): Data {
  const cur = currentShields(data, now)
  if (cur.count <= 0) return { ...data, shields: 0 }
  const nextCount = cur.count - 1
  const nextAt = cur.count >= maxShields ? now : now - (shieldRegenMs - cur.nextInMs)
  return { ...data, shields: nextCount, shieldAt: nextAt }
}
export function earnShield(data: Data, amount = 1, now = Date.now()): Data {
  const cur = currentShields(data, now)
  const nextCount = Math.min(maxShields, cur.count + Math.max(1, amount))
  const nextAt = nextCount >= maxShields ? 0 : cur.count < maxShields ? now - (shieldRegenMs - cur.nextInMs) : 0
  return { ...data, shields: nextCount, shieldAt: nextAt }
}
export function streakInfo(days: number[], hasPlus = false, freezes = 0, today = localDay()) {
  const practicedToday = days.includes(today)
  let start: number | null = null
  let protectedGap = false
  if (practicedToday) start = today
  else if (days.includes(today - 1)) start = today - 1
  else if ((hasPlus || freezes > 0) && days.includes(today - 2)) {
    start = today - 2
    protectedGap = true
  }
  if (start === null) return { streak: 0, practicedToday, protectedGap }
  let streak = 0
  while (days.includes(start - streak)) streak++
  return { streak, practicedToday, protectedGap }
}
function load(): Data {
  try {
    const data = { ...defaults, ...JSON.parse(localStorage.getItem(key) || '{}') }
    if (
      packs.some((p) => p.id === data.lang) &&
      [0, 1, 2].includes(data.level) &&
      data.history &&
      data.path &&
      ['Flashcards', 'Journey'].includes(data.mode) &&
      Array.isArray(data.days) &&
      Array.isArray(data.stars)
    )
      return {
        ...data,
        native: packs.some((p) => p.id === data.native) ? data.native : 'en',
        shields:
          typeof data.shields === 'number'
            ? Math.max(0, Math.min(maxShields, data.shields))
            : maxShields,
        shieldAt: typeof data.shieldAt === 'number' ? data.shieldAt : 0,
        freezes: typeof data.freezes === 'number' ? Math.max(0, data.freezes) : 1,
      }
  } catch {}
  return defaults
}
export const token = (lang: string, i: number) => lang + '-' + concepts[i][0]
export function nextCard(data: Data, now = Date.now()) {
  const all = deckFor(data.lang).map((_, i) => data.history[token(data.lang, i)])
  const turn = all.reduce((sum, r) => sum + (r?.tries || 0), 0)
  const priority = (r: Recall | undefined, i: number) => {
    if (!r) return 20 + i
    if (r.stage === 0 && !r.miss) return 15 + i / 1000
    if (r.miss && turn >= r.turn) return -30 + r.turn - turn
    if (r.stage >= 2 && r.due <= now) return -10
    if (r.stage === 1 && turn >= r.turn) return 0
    return 1000 + r.turn
  }
  return all.map((r, i) => ({ i, score: priority(r, i) })).sort((a, b) => a.score - b.score)[0].i
}
export function puzzle(lang: string, index: number, difficulty: number) {
  const pack = packs.find((p) => p.id === lang)!
  const word = pack.entries[index][0].normalize('NFC')
  const letters = Array.from(word)
  const places = letters.map((v, i) => (/\p{L}/u.test(v) ? i : -1)).filter((n) => n >= 0)
  const count = Math.min(
    places.length,
    [1, places.length >= 7 ? 3 : 2, Math.max(3, Math.ceil(places.length * 0.75))][difficulty],
  )
  const first =
    index === 0 && difficulty === 0
      ? ({ en: 3, fr: 2, es: 3, ko: 1, ja: 2, de: 4 } as Record<string, number>)[lang]
      : undefined
  const gaps =
    first === undefined
      ? shuffled(places)
          .slice(0, count)
          .sort((a, b) => a - b)
      : [first]
  const needed = gaps.map((i) => letters[i])
  const alphabet = Array.from(pack.alphabet)
  const extras = shuffled(alphabet.filter((c) => !needed.some((n) => n.toLowerCase() === c))).slice(
    0,
    Math.max(2, 4 - count),
  )
  // Keep capitalization independent from the identity of a letter tile.
  return {
    letters,
    gaps,
    options: shuffled([...needed, ...extras]),
    meanings: shuffled([
      index,
      ...shuffled(pack.entries.map((_, i) => i).filter((i) => i !== index)).slice(0, 2),
    ]),
  }
}
export type ExerciseKind = 'spell' | 'meaning' | 'pairs' | 'sentence'
function cleanToken(t: string) {
  return t.replace(/^[“"'(¡¿]+|[”"')?!.,;。！？]+$/g, '')
}
export function sentencePuzzle(lang: string, index: number) {
  const pack = packs.find((p) => p.id === lang)
  if (!pack || !pack.entries[index]) return null
  const raw = pack.entries[index][2].trim()
  const answer = raw
    .split(/\s+/)
    .map(cleanToken)
    .filter(Boolean)
  if (answer.length < 3 || answer.length > 9) return null
  const lowerSet = new Set(answer.map((w) => w.toLocaleLowerCase(pack.locale)))
  const pool: string[] = []
  for (let offset = 1; offset < pack.entries.length && pool.length < 10; offset++) {
    const other = pack.entries[(index + offset) % pack.entries.length][2]
    for (const tok of other.split(/\s+/).map(cleanToken)) {
      if (tok.length >= 2 && !lowerSet.has(tok.toLocaleLowerCase(pack.locale))) {
        lowerSet.add(tok.toLocaleLowerCase(pack.locale))
        pool.push(tok)
      }
    }
  }
  const extras = shuffled(pool).slice(0, 2)
  return {
    answer,
    tiles: shuffled([...answer, ...extras]),
  }
}
export function pairsPuzzle(lang: string, index: number) {
  const deck = deckFor(lang)
  const pool = deck.map((_, i) => i).filter((i) => i !== index)
  const picked = [index, ...shuffled(pool).slice(0, 3)]
  return {
    left: shuffled(picked),
    right: shuffled(picked),
  }
}
export function exerciseFor(
  lang: string,
  index: number,
  quiz: boolean,
  forced: boolean,
  stepCount: number,
): ExerciseKind {
  if (forced) return 'spell'
  if (quiz) return 'meaning'
  const mod = Math.abs(stepCount) % 3
  if (mod === 1) return sentencePuzzle(lang, index) ? 'sentence' : 'pairs'
  if (mod === 2) return 'pairs'
  return 'spell'
}
export function answered(
  data: Data,
  index: number,
  correct: boolean,
  quiz: boolean,
  now = Date.now(),
) {
  const id = token(data.lang, index),
    old = data.history[id]
  const tries = (old?.tries || 0) + 1
  const turn = deckFor(data.lang).reduce(
    (s, _, i) => s + (data.history[token(data.lang, i)]?.tries || 0),
    1,
  )
  const stage = !correct
    ? 0
    : quiz || old?.meaningKnown
      ? 2
      : !old?.stage
        ? 1
        : old.stage === 2 && old.due <= now
          ? 3
          : old.stage
  const due =
    stage === 3
      ? now + 7 * day
      : stage === 2
        ? quiz || old?.meaningKnown
          ? now + day
          : old.due
        : 0
  const entry = { stage, due, tries, turn: turn + (correct ? 3 : 1), miss: !correct }
  const today = localDay()
  return {
    ...data,
    days: data.days.includes(today) ? data.days : [...data.days, today],
    history: { ...data.history, [id]: entry },
  }
}
let audioContext: AudioContext | undefined
export function feedback(correct: boolean, enabled: boolean) {
  if (!enabled) return
  try {
    navigator.vibrate?.(correct ? 14 : 26)
    if (!window.AudioContext) return
    const ctx = (audioContext ??= new AudioContext())
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {})
    const note = ctx.createOscillator(),
      volume = ctx.createGain()
    note.frequency.setValueAtTime(correct ? 660 : 260, ctx.currentTime)
    note.frequency.exponentialRampToValueAtTime(correct ? 880 : 196, ctx.currentTime + 0.08)
    volume.gain.setValueAtTime(0.035, ctx.currentTime)
    volume.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15)
    note.connect(volume).connect(ctx.destination)
    note.start()
    note.stop(ctx.currentTime + 0.16)
  } catch {}
}
export function useStudy(legacy: Legacy, hasPlus = false) {
  const [data, save] = useState(() => migrate(load(), legacy))
  const [now, setNow] = useState(() => Date.now())
  function battleWord(text: string, ok: boolean) {
    const index = words.findIndex((w) => w.text === text)
    if (index < 0) return
    save((prev) => {
      const english = { ...prev, lang: 'en' }
      const id = token('en', index + startEnglish)
      const next = answered(english, index + startEnglish, ok, false)
      // A timed hint cannot replace a delayed recall test.
      if (ok && prev.history[id]?.stage >= 2) next.history[id] = prev.history[id]
      return { ...next, lang: prev.lang }
    })
  }
  const [blocked, block] = useState(false)
  const [voices, list] = useState<SpeechSynthesisVoice[]>([])
  const [notice, notify] = useState('')
  const pack = packs.find((p) => p.id === data.lang)!
  const patch = (partial: Partial<Data>) => save((prev) => ({ ...prev, ...partial }))
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(data))
    } catch {
      block(true)
    }
  }, [data])
  useEffect(() => {
    const engine = window.speechSynthesis
    if (!engine) return
    const fetch = () => list(engine.getVoices())
    fetch()
    engine.addEventListener('voiceschanged', fetch)
    return () => engine.removeEventListener('voiceschanged', fetch)
  }, [])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => notify(''), 4000)
    return () => clearTimeout(timer)
  }, [notice])
  function speak(text: string, lang = pack.id, auto = false, rate = 0.85) {
    const engine = window.speechSynthesis
    const fail = () => {
      if (!auto) notify('No voice available. Check your device’s speech languages.')
    }
    if (!engine || !window.SpeechSynthesisUtterance) return fail()
    const locale = packs.find((p) => p.id === lang)!.locale
    const voice =
      voices.find((v) => v.voiceURI === data.voice[lang] && v.lang.startsWith(lang)) ||
      voices.find((v) => v.lang === locale) ||
      voices.find((v) => v.lang.startsWith(lang))
    if (voices.length && !voice) return fail()
    engine.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = locale
    u.rate = rate
    if (voice) u.voice = voice
    u.onerror = (e) => {
      if (!['canceled', 'interrupted'].includes(e.error)) fail()
    }
    engine.speak(u)
  }
  const shields = currentShields(data, now)
  useEffect(() => {
    if (shields.count >= maxShields || hasPlus) return
    const timer = window.setInterval(() => setNow(Date.now()), 15000)
    return () => window.clearInterval(timer)
  }, [shields.count, hasPlus])
  const { streak, practicedToday, protectedGap } = streakInfo(data.days, hasPlus, data.freezes)
  const mastered = Object.values(data.history).filter((x) => x.stage === 3).length
  function star(i: number) {
    const id = token(data.lang, i)
    patch({
      stars: data.stars.includes(id) ? data.stars.filter((k) => k !== id) : [...data.stars, id],
    })
  }
  function loseShield() {
    if (hasPlus) return
    const ts = Date.now()
    setNow(ts)
    save((prev) => spendShield(prev, ts))
  }
  function refillShield(amount = 1) {
    const ts = Date.now()
    setNow(ts)
    save((prev) => earnShield(prev, amount, ts))
  }
  const native = packs.some((p) => p.id === data.native) ? data.native! : 'en'
  const replace = (next: Data) => save(next)
  return {
    data,
    patch,
    replace,
    battleWord,
    pack,
    native,
    speak,
    star,
    voices,
    blocked,
    notice,
    streak,
    practicedToday,
    protectedGap,
    shields,
    hasPlus,
    loseShield,
    refillShield,
    mastered,
  }
}
export type Study = ReturnType<typeof useStudy>
