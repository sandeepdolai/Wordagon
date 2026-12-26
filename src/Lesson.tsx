import { useState, useEffect, useRef, type PointerEvent } from 'react'
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  Crown,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Volume2,
  Undo2,
  X,
} from 'lucide-react'
import { Artwork } from './Artwork'
import { concepts, levels } from './lessons'
import { firstGuess } from './league'
import { words } from './content'
import { chapters } from './journey'
import { conceptText, nativePronunciation } from './locales'
import {
  position,
  completeWord,
  feedback,
  answered,
  nextCard,
  puzzle,
  token,
  type Study,
} from './study'

export function Lesson({
  study,
  difficulty,
  forced,
  finish,
  openPlus,
  rechargeSignal = 0,
}: {
  study: Study
  difficulty: () => void
  forced: number[] | null
  finish: () => void
  openPlus?: () => void
  rechargeSignal?: number
}) {
  const { data, pack, native, patch, speak, star, shields, hasPlus, loseShield, refillShield } = study
  const journey = data.mode === 'Journey'
  const path = position(data)
  const [completed, celebrate] = useState<number | null>(() =>
    journey && path.at >= path.length ? path.levels : null,
  )
  const [recharging, setRecharging] = useState(false)
  const [earnedShield, setEarnedShield] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [i, set] = useState(() =>
    journey ? path.start + Math.min(path.at, path.length - 1) : (forced?.[0] ?? nextCard(data)),
  )
  const [quiz, mode] = useState(() => !journey && data.history[token(pack.id, i)]?.stage === 1)
  const [task, change] = useState(() => puzzle(pack.id, i, data.level))
  const [used, pick] = useState<number[]>([])
  const [result, show] = useState<boolean | null>(null)
  const [settled, settle] = useState(false)
  const [moving, move] = useState(false)
  const [drag, shift] = useState({ x: 0, y: 0 })
  const start = useRef<{ x: number; y: number } | null>(null)
  const [scene] = concepts[i]
  const { clue: meaning, example: translation } = conceptText(native, i)
  const pronounce = nativePronunciation(native, pack.id, i)
  const [word, reading, example] = pack.entries[i]
  const { letters, gaps, options, meanings } = task
  const locked = result !== null
  const resolved = locked && settled
  const saved = data.stars.includes(token(pack.id, i))
  const index = i - path.start
  const last = journey && result && (index + 1) % path.size === 0
  const pending =
    resolved && !last
      ? journey
        ? i + Number(result)
        : forced
          ? (forced[1] ?? null)
          : nextCard(data)
      : null
  const peek =
    pending !== null && (journey || data.history[token(pack.id, pending)]?.stage !== 1)
      ? pending
      : null
  const card = useRef<HTMLDivElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const count = pack.entries.filter((_, j) => data.history[token(pack.id, j)]).length
  const upper = (c: string) => (c === 'ß' ? 'ẞ' : c.toLocaleUpperCase(pack.locale))
  const step = journey ? (index % path.size) + 1 : count + Number(!data.history[token(pack.id, i)])
  const total = journey ? path.size : pack.entries.length
  const progressStart = journey ? i - step + 1 : 0

  function startRechargePractice() {
    const seenIndex = pack.entries.findIndex((_, j) => !!data.history[token(pack.id, j)])
    const target = seenIndex >= 0 ? seenIndex : path.start
    setRecharging(true)
    setEarnedShield(false)
    setShowHint(false)
    set(target)
    mode(false)
    change(puzzle(pack.id, target, 0))
    pick([])
    show(null)
    settle(false)
  }

  useEffect(() => {
    if (rechargeSignal > 0) startRechargePractice()
  }, [rechargeSignal])

  function answer(ok: boolean, ids: number[] = []) {
    if (locked) return
    show(ok)
    const updated = answered(data, i, ok, quiz)
    patch(journey && ok ? completeWord(updated, i) : updated)
    if (ok && recharging) {
      refillShield(1)
      setEarnedShield(true)
      setRecharging(false)
    } else if (!ok && !hasPlus && !recharging) {
      loseShield()
    }
    feedback(ok, data.feedback)
    if (typeof scene === 'number' && !quiz) {
      const wrong = ids.findIndex((id, n) => upper(options[id]) !== upper(letters[gaps[n]]))
      const n = wrong < 0 ? 0 : wrong
      firstGuess({ ...words[scene], gap: gaps[n] }, upper(options[ids[n]]))
    }
    if (data.audio) speak(word, pack.id, true)
  }
  useEffect(() => {
    if (!locked) return
    const timer = setTimeout(
      () => settle(true),
      quiz || matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320,
    )
    return () => clearTimeout(timer)
  }, [locked])
  useEffect(() => {
    if (!resolved) return
    requestAnimationFrame(() => {
      const el = next.current
      el?.focus({ preventScroll: true })
      if (el && el.getBoundingClientRect().bottom > innerHeight - 8)
        el.scrollIntoView({ block: 'center' })
    })
  }, [resolved])
  function choose(n: number) {
    if (locked || used.includes(n) || moving) return
    if (quiz) {
      answer(n === i)
      return
    }
    const ids = [...used, n]
    pick(ids)
    if (ids.length === gaps.length)
      answer(
        ids.every((id, j) => upper(options[id]) === upper(letters[gaps[j]])),
        ids,
      )
  }
  function advance(dir = -1) {
    if (!resolved || moving) return
    move(true)
    shift({ x: dir * 490, y: -135 })
  }
  useEffect(() => {
    if (!moving) return
    const t = setTimeout(
      () => {
        if (last) celebrate((index + 1) / path.size)
        const j = pending ?? i
        if (forced !== null) finish()
        set(j)
        mode(!journey && data.history[token(pack.id, j)]?.stage === 1)
        change(puzzle(pack.id, j, data.level))
        pick([])
        show(null)
        setShowHint(false)
        setEarnedShield(false)
        settle(false)
        move(false)
        shift({ x: 0, y: 0 })
        requestAnimationFrame(() => {
          window.scrollTo(0, 0)
          card.current?.focus({ preventScroll: true })
        })
      },
      matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 260,
    )
    return () => clearTimeout(t)
  }, [moving])
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        completed !== null ||
        document.querySelector('dialog[open],.dockOpen') ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.repeat
      )
        return
      if (locked) {
        if (e.key === 'ArrowRight') advance()
        return
      }
      if (e.key === 'Backspace') pick(used.slice(0, -1))
      if (quiz && /^[1-3]$/.test(e.key)) choose(meanings[+e.key - 1])
      if (!quiz) {
        const n = options.findIndex((v, k) => !used.includes(k) && upper(v) === upper(e.key))
        if (n !== -1) choose(n)
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  function down(e: PointerEvent<HTMLDivElement>) {
    if (!resolved || moving || (e.target as HTMLElement).closest('button')) return
    start.current = { x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function slide(e: PointerEvent) {
    if (!start.current || moving) return
    shift({ x: e.clientX - start.current.x, y: (e.clientY - start.current.y) * 0.32 })
  }
  function release(e: PointerEvent) {
    if (!start.current) return
    const diff = e.clientX - start.current.x
    start.current = null
    if (Math.abs(diff) > 60 && e.type !== 'pointercancel') advance(Math.sign(diff))
    else shift({ x: 0, y: 0 })
  }
  if (completed !== null) {
    const end = completed === path.levels
    return (
      <section className="journeyFinish" role="status">
        <div className="postcard">
          <Artwork scene={concepts[path.start + (completed - 1) * path.size][0]} />
        </div>
        <h1>{end ? 'Journey complete' : 'Level ' + completed + ' complete'}</h1>
        <p>
          {completed * path.size} of {path.length} words · {pack.name}
        </p>
        <button
          className="ink"
          onClick={() => {
            if (end) patch({ mode: 'Flashcards' })
            else {
              const j = path.start + completed * path.size
              set(j)
              change(puzzle(pack.id, j, data.level))
              celebrate(null)
            }
          }}
        >
          {end
            ? 'Review in Flashcards'
            : 'Next level' + (pack.id === 'en' ? ' · ' + chapters[completed] : '')}{' '}
          <ArrowRight size={18} />
        </button>
        {!end && (
          <button className="plain" onClick={() => patch({ mode: 'Flashcards' })}>
            Review in Flashcards <ArrowRight size={16} />
          </button>
        )}
      </section>
    )
  }
  if (!hasPlus && shields.count <= 0 && !recharging && !resolved && !forced) {
    return (
      <section className="lesson" aria-label="Out of mistake shields">
        <div className="shieldEmptyCard" role="status">
          <span className="shieldEmptyIcon" aria-hidden="true">
            <ShieldAlert size={28} />
          </span>
          <h2>Out of mistake shields</h2>
          <p>
            All 6 languages stay free. Practice 1 review word to earn +1 shield back, or unlock Unlimited Shields with Plus.
          </p>
          <div className="shieldEmptyActions">
            <button type="button" className="ink" onClick={openPlus}>
              <Crown size={17} />
              Unlock Unlimited Shields
            </button>
            <button type="button" className="secondaryBtn" onClick={startRechargePractice}>
              <RotateCcw size={16} />
              Practice 1 word (+1 Shield)
            </button>
          </div>
        </div>
      </section>
    )
  }
  const title =
    quiz && !resolved
      ? 'Choose the meaning'
      : gaps.length === 1
        ? 'Choose the missing letter'
        : 'Choose the missing letters'
  return (
    <section className={'lesson' + (moving ? ' leaving' : '')} aria-label="Word practice">
      {recharging && (
        <div className="rechargeBanner" role="status">
          <span className="vitalTag">+1 shield review</span>
        </div>
      )}
      <div className="fan" key={scene + String(quiz)}>
        {[3, 2, 1].map((n) => (
          <div key={n} className={'under u' + n}>
            {n === 1 && resolved && (
              <div
                className="peek"
                aria-hidden="true"
                style={{ opacity: moving ? 1 : Math.min(1, Math.abs(drag.x) / 87) }}
              >
                {peek !== null ? (
                  <Artwork scene={concepts[peek][0]} />
                ) : (
                  pending !== null && <span>{pack.entries[pending][0]}</span>
                )}
              </div>
            )}
          </div>
        ))}
        <div
          className={'picture' + (resolved ? ' swipe' : '')}
          onPointerDown={down}
          onPointerMove={slide}
          onPointerUp={release}
          onPointerCancel={release}
          style={{
            transform: `perspective(900px) translate3d(${drag.x}px,${drag.y}px,0) rotate(${drag.x * 0.043}deg) rotateY(${drag.x * -0.064}deg)`,
            transition: start.current ? 'none' : undefined,
          }}
        >
          {quiz && !resolved ? (
            <div className="mystery">
              <span lang={pack.id}>{word}</span>
              <div className="readingRow">
                {pronounce && (
                  <b className="pronounceTag" lang={native}>
                    {pronounce}
                  </b>
                )}
                <small>{reading}</small>
              </div>
              <button className="orb" onClick={() => speak(word)} aria-label="Play pronunciation">
                <Volume2 />
              </button>
            </div>
          ) : (
            <Artwork scene={scene} />
          )}
          {resolved && (
            <div className="swipeHint" aria-hidden="true">
              {forced?.length === 1 ? 'Swipe to finish' : 'Swipe to continue'}{' '}
              <ArrowRight size={14} />
            </div>
          )}
          {!(quiz && !resolved) && (
            <button
              type="button"
              className="cardListen"
              aria-label={'Hear ' + word}
              onClick={() => speak(word)}
            >
              <Volume2 size={20} />
            </button>
          )}
          <button
            className="mark"
            aria-pressed={saved}
            aria-label={saved ? 'Remove bookmark' : 'Bookmark word'}
            onClick={() => star(i)}
          >
            <Bookmark size={21} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
      <div className="challenge" role="group" aria-label={title} ref={card} tabIndex={-1} key={i}>
        <div className="lessonMeta">
          <button
            onClick={difficulty}
            disabled={locked || quiz}
            data-level={data.level}
            aria-label={quiz ? 'Meaning quiz' : 'Difficulty, ' + levels[data.level]}
          >
            {quiz ? 'Meaning quiz' : levels[data.level]}
            {!resolved && !quiz && <ChevronDown size={15} />}
          </button>
          <div className="steps" aria-hidden="true">
            {journey || total <= 12 ? (
              Array.from({ length: total }, (_, j) => {
                const n = progressStart + j
                const item = data.history[token(pack.id, n)]
                return (
                  <i
                    key={n}
                    className={
                      n === i && !locked
                        ? 'current'
                        : journey
                          ? n < i || (n === i && result)
                            ? 'hit'
                            : n === i && locked
                              ? 'retry'
                              : ''
                          : item?.miss
                            ? 'retry'
                            : item
                              ? 'hit'
                              : ''
                    }
                  />
                )
              })
            ) : (
              <div className="longTrack">
                <i style={{ width: (100 * step) / total + '%' }} />
              </div>
            )}
          </div>
          <span>
            {step} / {total}
          </span>
        </div>
        {resolved ? (
          <div className="reveal" role="status">
            <div className={'verdict ' + (result ? 'rightAnswer' : 'wrongAnswer')}>
              {result ? <Check size={16} /> : <X size={16} />}
              {result
                ? earnedShield
                  ? 'Correct · +1 shield!'
                  : 'Correct'
                : !hasPlus && !recharging
                  ? 'Let’s review · -1 shield'
                  : hasPlus
                    ? 'Let’s review · Protected'
                    : 'Let’s review'}
            </div>
            <div className="spoken">
              <strong lang={pack.id}>{word}</strong>
              <button aria-label="Play pronunciation" className="orb" onClick={() => speak(word)}>
                <Volume2 size={21} />
              </button>
            </div>
            <div className="readingRow">
              {pronounce && (
                <span className="pronounceTag" lang={native}>
                  {pronounce}
                </span>
              )}
              <span className="reading">{reading}</span>
            </div>
            <p>{meaning}</p>
            <div className="example">
              <div>
                <span lang={pack.id}>{example}</span>
                {pack.id !== native && <small>{translation}</small>}
              </div>
              <button
                type="button"
                aria-label="Play example pronunciation"
                className="orb"
                onClick={() => speak(example)}
              >
                <Volume2 size={21} />
              </button>
            </div>
            <button ref={next} disabled={moving} className="ink" onClick={() => advance(-1)}>
              {forced?.length === 1
                ? 'Back to library'
                : last
                  ? 'Finish level'
                  : journey && !result
                    ? 'Try again'
                    : 'Next word'}{' '}
              <ArrowRight size={19} />
            </button>
          </div>
        ) : quiz ? (
          <div className="choices">
            <h2>{title}</h2>
            {meanings.map((n) => (
              <button key={n} onClick={() => choose(n)}>
                {conceptText(native, n).clue}
              </button>
            ))}
          </div>
        ) : (
          <>
            <h1 className="lessonClue">{meaning}</h1>
            <button
              type="button"
              className={'hintChip' + (showHint ? ' open' : '')}
              aria-expanded={showHint}
              onClick={() => setShowHint((v) => !v)}
            >
              <Sparkles size={14} />
              <span lang={showHint && pronounce ? native : pack.id}>
                {showHint ? (pronounce ? `${pronounce} · ${reading}` : reading) : 'Sound hint'}
              </span>
            </button>
            <div
              className={locked ? 'spelling finalTile' : 'spelling'}
              lang={pack.id}
              role="img"
              aria-label={letters
                .map((v, k) => {
                  const idx = gaps.indexOf(k)
                  return idx === -1 ? v : idx >= used.length ? 'blank' : options[used[idx]]
                })
                .join(', ')}
              style={{ '--length': letters.length } as React.CSSProperties}
              aria-live="polite"
            >
              {letters.map((c, k) => {
                const slot = gaps.indexOf(k),
                  empty = slot >= used.length
                return (
                  <span
                    key={k}
                    aria-label={empty ? 'blank' : undefined}
                    className={
                      slot < 0
                        ? ''
                        : empty
                          ? slot === used.length
                            ? 'hole focusGap'
                            : 'hole'
                          : locked && upper(options[used[slot]]) !== upper(c)
                            ? 'placed mistake'
                            : 'placed'
                    }
                  >
                    {slot < 0 ? upper(c) : empty ? '' : upper(options[used[slot]])}
                  </span>
                )
              })}
            </div>
            <div className="instruction">
              {pack.id === 'ko'
                ? 'Choose the missing syllable' + (gaps.length === 1 ? '' : 's')
                : pack.id === 'ja'
                  ? 'Choose the missing kana'
                  : title}
              {!locked && !!used.length && (
                <button aria-label="Undo last tile" onClick={() => pick(used.slice(0, -1))}>
                  <Undo2 size={18} />
                </button>
              )}
            </div>
            <div
              className={'options ' + (options.length > 6 ? 'many' : '')}
              lang={pack.id}
              style={
                {
                  '--cols': options.length > 6 ? Math.ceil(options.length / 2) : options.length,
                } as React.CSSProperties
              }
            >
              {options.map((v, n) => (
                <button key={n} disabled={locked || used.includes(n)} onClick={() => choose(n)}>
                  {upper(v)}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
