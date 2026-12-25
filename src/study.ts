import { useEffect, useState } from 'react'
import { shuffled } from './content'
import { concepts, packs } from './lessons'

type Recall = { stage: number; due: number; turn: number; miss: boolean; tries: number }
type Data = {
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
}
const defaults: Data = {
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
}
const key = 'rikoword-study-v1'
const day = 86400000
function localDay() {
  const d = new Date()
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / day
}
function load(): Data {
  try {
    const data = { ...defaults, ...JSON.parse(localStorage.getItem(key) || '{}') }
    if (
      packs.some((p) => p.id === data.lang) &&
      [0, 1, 2].includes(data.level) &&
      data.history &&
      Array.isArray(data.days) &&
      Array.isArray(data.stars)
    )
      return data
  } catch {}
  return defaults
}
export const token = (lang: string, i: number) => lang + '-' + concepts[i][0]
export function nextCard(data: Data, now = Date.now()) {
  const all = concepts.map((_, i) => data.history[token(data.lang, i)])
  const turn = all.reduce((sum, r) => sum + (r?.tries || 0), 0)
  const priority = (r: Recall | undefined, i: number) => {
    if (!r) return 20 + i
    if (r.miss && turn >= r.turn) return -30 + r.turn - turn
    if (r.stage >= 2 && r.due <= now) return -10
    if (r.stage === 1 && turn >= r.turn) return 0
    return 100 + r.turn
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
      ...shuffled(concepts.map((_, i) => i).filter((i) => i !== index)).slice(0, 2),
    ]),
  }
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
  const turn = concepts.reduce((s, _, i) => s + (data.history[token(data.lang, i)]?.tries || 0), 1)
  const stage = !correct
    ? 0
    : quiz
      ? 2
      : !old?.stage
        ? 1
        : old.stage === 2 && old.due <= now
          ? 3
          : old.stage
  const due = stage === 3 ? now + 7 * day : stage === 2 ? (quiz ? now + day : old.due) : 0
  const entry = { stage, due, tries, turn: turn + (correct ? 3 : 1), miss: !correct }
  const today = localDay()
  return {
    ...data,
    days: data.days.includes(today) ? data.days : [...data.days, today],
    history: { ...data.history, [id]: entry },
  }
}
export function useStudy() {
  const [data, save] = useState(load)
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
  function speak(text: string, lang = pack.id, auto = false) {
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
    u.rate = 0.85
    if (voice) u.voice = voice
    u.onerror = (e) => {
      if (!['canceled', 'interrupted'].includes(e.error)) fail()
    }
    engine.speak(u)
  }
  const today = localDay()
  let streak = 0,
    start = data.days.includes(today) ? today : today - 1
  while (data.days.includes(start - streak)) streak++
  const mastered = Object.values(data.history).filter((x) => x.stage === 3).length
  function star(i: number) {
    const id = token(data.lang, i)
    patch({
      stars: data.stars.includes(id) ? data.stars.filter((k) => k !== id) : [...data.stars, id],
    })
  }
  return { data, patch, pack, speak, star, voices, blocked, notice, streak, mastered }
}
export type Study = ReturnType<typeof useStudy>
