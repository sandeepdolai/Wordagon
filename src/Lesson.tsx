import { useState, useEffect, useRef, type PointerEvent } from 'react'
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  Crown,
  RotateCcw,
  ShieldAlert,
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
  sentencePuzzle,
  pairsPuzzle,
  exerciseFor,
  token,
  type ExerciseKind,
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
  const [turnCount, setTurnCount] = useState(0)
  const [i, set] = useState(() =>
    journey ? path.start + Math.min(path.at, path.length - 1) : (forced?.[0] ?? nextCard(data)),
  )
  const [quiz, mode] = useState(() => !journey && data.history[token(pack.id, i)]?.stage === 1)
  const [task, change] = useState(() => puzzle(pack.id, i, data.level))
  const [sentenceData, setSentenceData] = useState(() => sentencePuzzle(pack.id, i))
  const [sentencePick, setSentencePick] = useState<number[]>([])
  const [pairsData, setPairsData] = useState(() => pairsPuzzle(pack.id, i))
  const [pairLeft, setPairLeft] = useState<number | null>(null)
  const [pairRight, setPairRight] = useState<number | null>(null)
  const [matchedPairs, setMatchedPairs] = useState<number[]>([])
  const [pairWrong, setPairWrong] = useState<[number, number] | null>(null)
  const [pairPenalized, setPairPenalized] = useState(false)
  const [used, pick] = useState<number[]>([])
  const [result, show] = useState<boolean | null>(null)
  const [settled, settle] = useState(false)
  const [moving, move] = useState(false)
  const [drag, shift] = useState({ x: 0, y: 0 })
  const start = useRef<{ x: number; y: number } | null>(null)
  const [scene] = concepts[i]
  const { word: nativeWord, clue: meaning, example: translation } = conceptText(native, i)
  const pronounce = nativePronunciation(native, pack.id, i)
  const [word, reading, example] = pack.entries[i]
  const { letters, gaps, options, meanings } = task
  const exercise: ExerciseKind = exerciseFor(
    pack.id,
    i,
    quiz,
    forced !== null || recharging,
    turnCount,
  )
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

  function resetExercises(langId: string, cardIndex: number, level: number) {
    change(puzzle(langId, cardIndex, level))
    setSentenceData(sentencePuzzle(langId, cardIndex))
    setSentencePick([])
    setPairsData(pairsPuzzle(langId, cardIndex))
    setPairLeft(null)
    setPairRight(null)
    setMatchedPairs([])
    setPairWrong(null)
    setPairPenalized(false)
    pick([])
    show(null)
    setEarnedShield(false)
    settle(false)
  }

  function startRechargePractice() {
    const seenIndex = pack.entries.findIndex((_, j) => !!data.history[token(pack.id, j)])
    const target = seenIndex >= 0 ? seenIndex : path.start
    setRecharging(true)
    setTurnCount(0)
    set(target)
    mode(false)
    resetExercises(pack.id, target, 0)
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
    } else if (!ok && !hasPlus && !recharging && exercise !== 'pairs') {
      loseShield()
    }
    feedback(ok, data.feedback)
    if (typeof scene === 'number' && exercise === 'spell') {
      const wrong = ids.findIndex((id, n) => upper(options[id]) !== upper(letters[gaps[n]]))
      const n = wrong < 0 ? 0 : wrong
      firstGuess({ ...words[scene], gap: gaps[n] }, upper(options[ids[n]]))
    }
    if (data.audio) speak(exercise === 'sentence' ? example : word, pack.id, true)
  }
  useEffect(() => {
    if (!locked) return
    const timer = setTimeout(
      () => settle(true),
      exercise !== 'spell' || matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320,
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
    if (exercise === 'meaning') {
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
  function pickSentenceTile(tileIdx: number) {
    if (locked || moving || sentencePick.includes(tileIdx)) return
    setSentencePick((prev) => [...prev, tileIdx])
  }
  function checkSentence() {
    if (locked || !sentenceData || sentencePick.length === 0) return
    const built = sentencePick.map((idx) => sentenceData.tiles[idx])
    const ok =
      built.length === sentenceData.answer.length &&
      built.every(
        (tok, idx) =>
          tok.toLocaleLowerCase(pack.locale) ===
          sentenceData.answer[idx].toLocaleLowerCase(pack.locale),
      )
    answer(ok)
  }
  function tapPair(side: 'left' | 'right', idx: number) {
    if (locked || moving || matchedPairs.includes(idx) || pairWrong) return
    if (side === 'left') {
      if (data.audio) speak(pack.entries[idx][0], pack.id, true)
      if (pairRight === null) {
        setPairLeft(pairLeft === idx ? null : idx)
        return
      }
      if (idx === pairRight) {
        const nextMatched = [...matchedPairs, idx]
        setMatchedPairs(nextMatched)
        setPairLeft(null)
        setPairRight(null)
        feedback(true, data.feedback)
        if (nextMatched.length === pairsData.left.length) answer(true)
      } else {
        setPairWrong([idx, pairRight])
        feedback(false, data.feedback)
        if (!pairPenalized && !hasPlus && !recharging) {
          loseShield()
          setPairPenalized(true)
        }
        setTimeout(() => {
          setPairWrong(null)
          setPairLeft(null)
          setPairRight(null)
        }, 460)
      }
    } else {
      if (pairLeft === null) {
        setPairRight(pairRight === idx ? null : idx)
        return
      }
      if (pairLeft === idx) {
        const nextMatched = [...matchedPairs, idx]
        setMatchedPairs(nextMatched)
        setPairLeft(null)
        setPairRight(null)
        feedback(true, data.feedback)
        if (nextMatched.length === pairsData.left.length) answer(true)
      } else {
        setPairWrong([pairLeft, idx])
        feedback(false, data.feedback)
        if (!pairPenalized && !hasPlus && !recharging) {
          loseShield()
          setPairPenalized(true)
        }
        setTimeout(() => {
          setPairWrong(null)
          setPairLeft(null)
          setPairRight(null)
        }, 460)
      }
    }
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
        setTurnCount((n) => n + 1)
        set(j)
        mode(!journey && data.history[token(pack.id, j)]?.stage === 1)
        resetExercises(pack.id, j, data.level)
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
      if (e.key === 'Backspace') {
        if (exercise === 'sentence') setSentencePick((prev) => prev.slice(0, -1))
        else if (exercise === 'spell') pick(used.slice(0, -1))
      }
      if (e.key === 'Enter' && exercise === 'sentence' && sentencePick.length > 0) {
        checkSentence()
        return
      }
      if (exercise === 'meaning' && /^[1-3]$/.test(e.key)) choose(meanings[+e.key - 1])
      if (exercise === 'spell') {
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
              resetExercises(pack.id, j, data.level)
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
  const showCard = resolved || exercise === 'spell' || exercise === 'meaning'
  const title =
    exercise === 'meaning' && !resolved
      ? 'Choose the meaning'
      : exercise === 'pairs' && !resolved
        ? 'Tap the matching pairs'
        : exercise === 'sentence' && !resolved
          ? 'Build the sentence'
          : gaps.length === 1
            ? 'Choose the missing letter'
            : 'Choose the missing letters'
  const stageModeLabel =
    exercise === 'meaning'
      ? 'Meaning quiz'
      : exercise === 'pairs'
        ? 'Match pairs'
        : exercise === 'sentence'
          ? 'Sentence'
          : levels[data.level]
  return (
    <section
      className={
        'lesson' + (moving ? ' leaving' : '') + (!showCard ? ' singleStage' : '')
      }
      aria-label="Word practice"
    >
      {recharging && (
        <div className="rechargeBanner" role="status">
          <span className="vitalTag">+1 shield review</span>
        </div>
      )}
      {showCard && (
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
            {exercise === 'meaning' && !resolved ? (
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
                <div className="mysteryAudio">
                  <button
                    className="orb"
                    onClick={() => speak(word)}
                    aria-label="Play pronunciation"
                  >
                    <Volume2 />
                  </button>
                  <button
                    type="button"
                    className="slowOrb"
                    onClick={() => speak(word, pack.id, false, 0.58)}
                    aria-label="Play pronunciation slowly"
                  >
                    0.7×
                  </button>
                </div>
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
            {!(exercise === 'meaning' && !resolved) && (
              <div className="cardAudioGroup">
                <button
                  type="button"
                  className="cardListen"
                  aria-label={'Hear ' + word}
                  onClick={() => speak(word)}
                >
                  <Volume2 size={20} />
                </button>
                <button
                  type="button"
                  className="cardSlow"
                  aria-label={'Hear ' + word + ' slowly'}
                  onClick={() => speak(word, pack.id, false, 0.58)}
                >
                  0.7×
                </button>
              </div>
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
      )}
      <div
        className={'challenge' + (!showCard ? ' wideStage' : '')}
        role="group"
        aria-label={title}
        ref={card}
        tabIndex={-1}
        key={i + '-' + exercise}
      >
        <div className="lessonMeta">
          <button
            onClick={difficulty}
            disabled={locked || exercise !== 'spell'}
            data-level={data.level}
            aria-label={exercise !== 'spell' ? stageModeLabel : 'Difficulty, ' + levels[data.level]}
          >
            {stageModeLabel}
            {!resolved && exercise === 'spell' && <ChevronDown size={15} />}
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
              <button
                type="button"
                aria-label="Play pronunciation slowly"
                className="slowOrb"
                onClick={() => speak(word, pack.id, false, 0.58)}
              >
                0.7×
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
              <div className="exampleAudio">
                <button
                  type="button"
                  aria-label="Play example pronunciation"
                  className="orb"
                  onClick={() => speak(example)}
                >
                  <Volume2 size={21} />
                </button>
                <button
                  type="button"
                  aria-label="Play example slowly"
                  className="slowOrb"
                  onClick={() => speak(example, pack.id, false, 0.58)}
                >
                  0.7×
                </button>
              </div>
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
        ) : exercise === 'meaning' ? (
          <div className="choices">
            <h2>{title}</h2>
            {meanings.map((n) => {
              const choiceLoc = conceptText(native, n)
              return (
                <button key={n} onClick={() => choose(n)}>
                  {pack.id !== native ? (
                    <>
                      <strong>{choiceLoc.word}</strong>
                      <small>{choiceLoc.clue}</small>
                    </>
                  ) : (
                    choiceLoc.clue
                  )}
                </button>
              )
            })}
          </div>
        ) : exercise === 'pairs' ? (
          <div className="pairsStage">
            <h2 className="stageHeading">{title}</h2>
            <p className="stageSub">Tap a word, then match its meaning</p>
            <div className="pairsGrid">
              <div className="pairsCol">
                {pairsData.left.map((idx) => {
                  const isMatched = matchedPairs.includes(idx)
                  const isSelected = pairLeft === idx
                  const isWrong = pairWrong?.[0] === idx
                  const guide = nativePronunciation(native, pack.id, idx) || pack.entries[idx][1]
                  return (
                    <button
                      key={'l-' + idx}
                      type="button"
                      disabled={isMatched}
                      className={
                        'pairTile' +
                        (isMatched ? ' matched' : '') +
                        (isSelected ? ' selected' : '') +
                        (isWrong ? ' wrong' : '')
                      }
                      onClick={() => tapPair('left', idx)}
                    >
                      <strong lang={pack.id}>{pack.entries[idx][0]}</strong>
                      <small>{guide}</small>
                    </button>
                  )
                })}
              </div>
              <div className="pairsCol">
                {pairsData.right.map((idx) => {
                  const isMatched = matchedPairs.includes(idx)
                  const isSelected = pairRight === idx
                  const isWrong = pairWrong?.[1] === idx
                  const locChoice = conceptText(native, idx)
                  return (
                    <button
                      key={'r-' + idx}
                      type="button"
                      disabled={isMatched}
                      className={
                        'pairTile meaningTile' +
                        (isMatched ? ' matched' : '') +
                        (isSelected ? ' selected' : '') +
                        (isWrong ? ' wrong' : '')
                      }
                      onClick={() => tapPair('right', idx)}
                    >
                      <span lang={native}>
                        {pack.id !== native ? locChoice.word : locChoice.clue}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        ) : exercise === 'sentence' && sentenceData ? (
          <div className="sentenceStage">
            <h2 className="stageHeading">{title}</h2>
            <div className="sentencePrompt">
              <div className="sentenceAudioRow">
                <button
                  type="button"
                  className="listenPill"
                  onClick={() => speak(example)}
                  aria-label="Play sentence"
                >
                  <Volume2 size={18} />
                  <span>Listen</span>
                </button>
                <button
                  type="button"
                  className="slowOrb"
                  onClick={() => speak(example, pack.id, false, 0.58)}
                  aria-label="Play sentence slowly"
                >
                  0.7×
                </button>
              </div>
              <p className="sentenceTranslation" lang={native}>
                {pack.id !== native ? translation : meaning}
              </p>
            </div>
            <div className="sentenceZone" aria-live="polite">
              {sentencePick.length === 0 ? (
                <span className="zonePlaceholder">Tap the words below in order</span>
              ) : (
                sentencePick.map((tileIdx, slotIdx) => (
                  <button
                    key={slotIdx + '-' + tileIdx}
                    type="button"
                    className="wordTile placedWord"
                    lang={pack.id}
                    onClick={() =>
                      setSentencePick((prev) => prev.filter((_, idx) => idx !== slotIdx))
                    }
                  >
                    {sentenceData.tiles[tileIdx]}
                  </button>
                ))
              )}
            </div>
            <div className="wordBank" lang={pack.id}>
              {sentenceData.tiles.map((tok, tileIdx) => (
                <button
                  key={tileIdx}
                  type="button"
                  className="wordTile"
                  disabled={sentencePick.includes(tileIdx)}
                  onClick={() => pickSentenceTile(tileIdx)}
                >
                  {tok}
                </button>
              ))}
            </div>
            <div className="sentenceActions">
              {sentencePick.length > 0 && (
                <button
                  type="button"
                  className="orb"
                  aria-label="Undo last word"
                  onClick={() => setSentencePick((prev) => prev.slice(0, -1))}
                >
                  <Undo2 size={19} />
                </button>
              )}
              <button
                type="button"
                className="ink"
                disabled={sentencePick.length === 0}
                onClick={checkSentence}
              >
                Check <Check size={18} />
              </button>
            </div>
          </div>
        ) : (
          <>
            {pack.id !== native ? (
              <div className="directWrap">
                <h1 className="directMeaning" lang={native}>
                  {nativeWord}
                </h1>
                <p className="lessonClue subClue">{meaning}</p>
              </div>
            ) : (
              <h1 className="lessonClue">{meaning}</h1>
            )}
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
