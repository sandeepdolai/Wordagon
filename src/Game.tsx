import React, { useEffect, useState } from 'react'
import { X, Check, Clock3 } from 'lucide-react'
import { Artwork } from './Artwork'
import { firstGuess } from './league'
import { bots, words, type Run, type Summary, type Word } from './content'

export function BattleArt({ clue }: { clue: string }) {
  const scene = words.findIndex((w) => w.clue === clue)
  return scene < 0 ? null : (
    <div className="battleArt" key={scene}>
      <Artwork scene={scene} />
    </div>
  )
}
const keys = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']
export function Keyboard({
  choose,
  letter,
  correct,
}: {
  choose: (key: string) => void
  letter: string
  correct: boolean
}) {
  return (
    <div className="keyboard">
      {keys.map((row, i) => (
        <div key={row}>
          {[...row].map((k) => (
            <button
              type="button"
              key={k}
              className={letter === k ? (correct ? 'yes' : 'no') : ''}
              onClick={() => choose(k)}
            >
              {k}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
export function Bar({ fraction }: { fraction: number }) {
  return (
    <div className="track">
      <div style={{ width: 100 * Math.max(0, Math.min(fraction, 1)) + '%' }} />
    </div>
  )
}
export function Tiles({ word, value, won }: { word: Word; value: string; won: boolean }) {
  return (
    <div
      className="letters"
      key={word.text}
      aria-label={[...word.text].map((c, i) => (i === word.gap ? value || 'blank' : c)).join(' ')}
    >
      {[...word.text].map((c, i) => (
        <span key={i} className={i === word.gap ? (won ? 'yes' : 'gap') : ''}>
          {i === word.gap ? value || '' : c}
        </span>
      ))}
    </div>
  )
}
function runner(start: number, offset = 0) {
  return {
    pos: offset,
    hits: offset,
    errors: 0,
    since: start,
    ended: 0,
    last: '',
    hint: '',
    correct: false,
    moveAt: 0,
  }
}
type Runner = ReturnType<typeof runner>
// The bot has its own deadlines even while the player is on a different word.
function botSchedule(run: Run, start: number) {
  const b = bots[run.opponent]
  let end = start
  return run.deck.map(() => {
    const response = Math.min(b.speed, run.seconds * 0.76) * (0.65 + Math.random() * 0.7)
    end += Math.min(response, run.seconds) * 1000
    return { end, correct: response < run.seconds && Math.random() < b.accuracy }
  })
}
type GameProps = {
  run: Run
  close: () => void
  finish: (summary: Summary) => void
  record: (word: string, correct: boolean) => void
}
export function Game({ run, close, finish, record }: GameProps) {
  const { mode, deck, offset, seconds, opponent } = run
  const versus = mode === 'Bot Battle',
    speed = mode === 'Speed Run'
  const [start] = useState(() => Date.now())
  const [now, clock] = useState(start)
  const [schedule] = useState(() => botSchedule(run, start))
  const [me, change] = useState(() => runner(start, offset))
  const total = deck.length
  const completed = schedule.filter((turn) => turn.end <= now)
  const botHits = completed.filter((turn) => turn.correct).length
  const botEnd = schedule[schedule.length - 1].end
  const remaining = (p: Runner, at: number) =>
    Math.max(0, speed ? start + 60000 - at : p.since + seconds * 1000 - at)
  function next(p: Runner, at: number) {
    const pos = p.pos + 1
    change({
      ...p,
      pos,
      ended: pos === total ? p.ended || at : 0,
      since: at,
      last: '',
      hint: '',
      moveAt: 0,
      correct: false,
    })
  }
  function enter(key: string) {
    const p = me,
      w = deck[p.pos],
      at = Date.now()
    if (!w || p.moveAt || p.ended) return
    if (p.correct) {
      if (key === 'Enter') next(p, at)
      return
    }
    if (remaining(p, at) === 0) return
    if (key === 'Reset') {
      change({ ...p, last: '', hint: '' })
      return
    }
    if (!/^[A-Z]$/.test(key)) return
    firstGuess(w, key)
    const correct = key === w.text[w.gap]
    if (!p.last || correct) record(w.text, correct)
    const last = correct && p.pos === total - 1
    change({
      ...p,
      last: key,
      correct,
      hits: p.hits + Number(correct),
      errors: p.errors + Number(!correct),
      hint: correct ? 'Correct! +100 points' : 'Try another letter.',
      ended: last ? at : 0,
      moveAt: correct ? at + 230 : 0,
    })
  }

  useEffect(() => {
    const timer = setInterval(() => clock(Date.now()), 50)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    function keyDown(e: KeyboardEvent) {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') {
        close()
        return
      }
      if (/^[a-z]$/i.test(e.key)) {
        e.preventDefault()
        enter(e.key.toUpperCase())
      } else if (e.key === 'Enter' && me.correct) {
        e.preventDefault()
        enter('Enter')
      } else if (e.key === 'Backspace') {
        e.preventDefault()
        enter('Reset')
      }
    }
    window.addEventListener('keydown', keyDown)
    return () => window.removeEventListener('keydown', keyDown)
  })

  useEffect(() => {
    const p = me
    if (p.pos < total) {
      if (p.moveAt) {
        if (now >= p.moveAt) next(p, p.moveAt)
      } else if (!speed && !p.ended && remaining(p, now) === 0) {
        const word = deck[p.pos]
        if (!p.last) record(word.text, false)
        change({
          ...p,
          last: word.text[word.gap],
          hint: 'Time’s up! ' + word.text,
          errors: p.errors + 1,
          moveAt: p.since + seconds * 1000 + 720,
        })
      }
    }
    const done = me.pos === total || (speed && remaining(me, now) === 0)
    if (!done || (versus && now < botEnd)) return
    const rival = versus
      ? { name: bots[opponent].name, correct: botHits, time: botEnd - start }
      : undefined
    finish({
      mode,
      correct: me.hits,
      total: speed ? me.hits : total,
      errors: me.errors,
      time: speed ? 60000 : (me.ended || Date.now()) - start,
      opponent: rival,
    })
  }, [now, me])

  function board(p: Runner) {
    const w = deck[p.pos],
      left = remaining(p, now)
    const status = p.correct ? 'good' : p.hint ? 'bad' : ''
    const select = (letter: string) => enter(letter)
    const question = Math.min(total, p.pos + 1)
    return (
      <section className="board timed" aria-label={mode}>
        <div className="topline">
          <button aria-label="Close game" onClick={close}>
            <X size={16} strokeWidth={2.25} />
            <kbd aria-hidden="true">Esc</kbd>
          </button>
          <Bar fraction={speed ? left / 60000 : question / total} />
          <span>{speed ? p.hits * 100 + ' pts' : question + '/' + total}</span>
        </div>
        {versus && (
          <div className="versus">
            <div>
              You <b>{me.hits * 100}</b>
              <small>{Math.min(10, me.pos + Number(me.correct))}/10</small>
            </div>
            <small>VS</small>
            <div>
              {bots[opponent].name} <b>{botHits * 100}</b>
              <small>{completed.length}/10</small>
            </div>
          </div>
        )}
        {w ? (
          <>
            <div className={'timer ' + (left <= 3000 ? 'bad' : '')}>
              <Clock3 size={16} />
              {Math.ceil(left / 1000)}s{!speed && <Bar fraction={left / (seconds * 1000)} />}
            </div>
            <BattleArt clue={w.clue} />
            <div className="clue">
              <p>{w.clue}</p>
            </div>
            <Tiles word={w} value={p.last} won={p.correct} />
            <div className={'feedback ' + status} role="status">
              <span key={p.last + p.errors}>{p.hint || 'Choose the missing letter.'}</span>
            </div>
            <Keyboard choose={select} letter={p.last} correct={p.correct} />
          </>
        ) : (
          <div className="wait">
            <Check size={30} />
            <h2>Finished</h2>
            <p>Waiting for {versus ? bots[opponent].name : 'the other player'}…</p>
          </div>
        )}
      </section>
    )
  }
  return <main className="game">{board(me)}</main>
}
