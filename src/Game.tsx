import React, { useEffect, useState } from 'react'
import { X, Check, Delete, Clock3 } from 'lucide-react'
import { bots, shuffled, words, type Run, type Summary, type Word } from './content'

const keys = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']
export function Keyboard({
  choose,
  letter,
  correct,
  backspace,
}: {
  choose: (key: string) => void
  letter: string
  correct: boolean
  backspace?: () => void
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
          {backspace && i === 2 && (
            <button aria-label="Delete letter" onClick={backspace}>
              <Delete size={20} />
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
function Bar({ fraction }: { fraction: number }) {
  return (
    <div className="track">
      <div style={{ width: 100 * Math.max(0, Math.min(fraction, 1)) + '%' }} />
    </div>
  )
}
function Tiles({ word, value, won }: { word: Word; value: string; won: boolean }) {
  return (
    <div
      className="letters"
      key={word.text}
      aria-label={[...word.text].map((c, i) => (i === word.gap ? value || 'blank' : c)).join(' ')}
    >
      {[...word.text].map((c, i) => (
        <span key={i} className={i === word.gap ? (won ? 'yes' : 'gap') : ''}>
          {i === word.gap ? value || '?' : c}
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
  record: (word: Word, position: number) => void
}
export function Game({ run, close, finish, record }: GameProps) {
  const { mode, deck, offset, seconds, opponent } = run
  const duel = mode === 'Multiplayer',
    versus = mode === 'Bot Battle',
    speed = mode === 'Speed Run'
  const timed = duel || versus || speed
  const [start] = useState(() => Date.now())
  const [now, clock] = useState(start)
  const [schedule] = useState(() => botSchedule(run, start))
  const [players, setPlayers] = useState(() => [runner(start, offset), runner(start)])
  const [me, other] = players
  const completed = schedule.filter((turn) => turn.end <= now)
  const botHits = completed.filter((turn) => turn.correct).length
  const botEnd = schedule[schedule.length - 1].end
  const remaining = (p: Runner, at: number) =>
    Math.max(0, speed ? start + 60000 - at : p.since + seconds * 1000 - at)
  function change(id: number, p: Runner) {
    setPlayers((prev) => prev.map((r, i) => (id === i ? p : r)))
  }
  function next(id: number, p: Runner, at: number) {
    const pos = p.pos + 1
    change(id, {
      ...p,
      pos,
      ended: pos === deck.length ? p.ended || at : 0,
      since: at,
      last: '',
      hint: '',
      moveAt: 0,
      correct: false,
    })
  }
  function enter(id: number, key: string) {
    const p = players[id],
      w = deck[p.pos],
      at = Date.now()
    if (!w || p.moveAt || p.ended) return
    if (p.correct) {
      if (key === 'Enter') next(id, p, at)
      return
    }
    if (timed && remaining(p, at) === 0) return
    if (key === 'Reset') {
      change(id, { ...p, last: '', hint: '' })
      return
    }
    if (!/^[A-Z]$/.test(key)) return
    const correct = key === w.text[w.gap]
    if (correct && id === 0) record(w, p.pos + 1)
    const last = correct && p.pos === deck.length - 1
    change(id, {
      ...p,
      last: key,
      correct,
      hits: p.hits + Number(correct),
      errors: p.errors + Number(!correct),
      hint: correct ? 'Correct! +100 points' : 'Try another letter.',
      ended: timed && last ? at : 0,
      moveAt: correct && timed ? at + 230 : 0,
    })
  }

  useEffect(() => {
    if (!timed) return
    const timer = setInterval(() => clock(Date.now()), 50)
    return () => clearInterval(timer)
  }, [timed])
  useEffect(() => {
    function keyDown(e: KeyboardEvent) {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') {
        close()
        return
      }
      // In a shared desktop match, player two keeps the pointer.
      if (duel && !window.matchMedia('(min-width: 840px)').matches) return
      if (/^[a-z]$/i.test(e.key)) {
        e.preventDefault()
        enter(0, e.key.toUpperCase())
      } else if (!duel && e.key === 'Enter' && me.correct) {
        e.preventDefault()
        enter(0, 'Enter')
      } else if (e.key === 'Backspace') {
        e.preventDefault()
        enter(0, 'Reset')
      }
    }
    window.addEventListener('keydown', keyDown)
    return () => window.removeEventListener('keydown', keyDown)
  })

  useEffect(() => {
    if (timed)
      players.slice(0, duel ? 2 : 1).forEach((p, id) => {
        if (p.moveAt) {
          if (now >= p.moveAt) next(id, p, p.moveAt)
        } else if (!speed && !p.ended && remaining(p, now) === 0) {
          const word = deck[p.pos]
          change(id, {
            ...p,
            last: word.text[word.gap],
            hint: 'Time’s up! ' + word.text,
            errors: p.errors + 1,
            moveAt: p.since + seconds * 1000 + 720,
          })
        }
      })
    const done = me.pos === deck.length || (speed && remaining(me, now) === 0)
    if (!done || (versus && now < botEnd) || (duel && other.pos < deck.length)) return
    const rival = versus
      ? { name: bots[opponent].name, correct: botHits, time: botEnd - start }
      : duel
        ? { name: 'Player 2', correct: other.hits, time: other.ended - start }
        : undefined
    finish({
      mode,
      correct: me.hits,
      total: speed ? me.hits : deck.length,
      errors: me.errors,
      time: speed ? 60000 : (me.ended || Date.now()) - start,
      opponent: rival,
    })
  }, [now, players])

  function board(p: Runner, id: number) {
    const w = deck[p.pos],
      left = remaining(p, now)
    const status = p.correct ? 'good' : p.hint ? 'bad' : ''
    const select = (letter: string) => enter(id, letter)
    const question = Math.min(deck.length, p.pos + 1)
    return (
      <section
        className={'board ' + (timed ? 'timed' : '')}
        aria-label={duel ? 'Player ' + (id + 1) : mode}
      >
        {duel ? (
          <div className="duel-head">
            <b>
              Player {id + 1}
              <small>{id === 0 ? 'Keyboard' : 'Mouse'}</small>
            </b>
            <span>{question}/10</span>
            <strong>{p.hits * 100} pts</strong>
          </div>
        ) : (
          <div className="topline">
            <button aria-label="Close game" onClick={close}>
              <X size={16} strokeWidth={2.25} />
              <kbd aria-hidden="true">Esc</kbd>
            </button>
            <Bar fraction={speed ? left / 60000 : question / deck.length} />
            <span>{speed ? p.hits * 100 + ' pts' : question + '/' + deck.length}</span>
          </div>
        )}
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
            {timed && (
              <div className={'timer ' + (left <= 3000 ? 'bad' : '')}>
                <Clock3 size={16} />
                {Math.ceil(left / 1000)}s{!speed && <Bar fraction={left / (seconds * 1000)} />}
              </div>
            )}
            <div className="clue">
              <small>COMPLETE THE WORD</small>
              <p>{w.clue}</p>
            </div>
            <Tiles word={w} value={p.last} won={p.correct} />
            <div className={'feedback ' + status} role="status">
              <span key={p.last + p.errors}>{p.hint || 'Choose the missing letter.'}</span>
            </div>
            <Keyboard choose={select} letter={p.last} correct={p.correct} />
            {!timed && (
              <button
                className={'round-action ' + (p.correct ? 'primary' : '')}
                onClick={() => select(p.correct ? 'Enter' : 'Reset')}
              >
                <span>
                  {p.correct
                    ? question === deck.length
                      ? 'View results'
                      : 'Continue'
                    : 'Reset challenge'}
                </span>
                <kbd aria-hidden="true">{p.correct ? 'Enter' : <Delete size={15} />}</kbd>
              </button>
            )}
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
  return (
    <main className={'game ' + (duel ? 'duel' : '')}>
      {duel && board(other, 1)}
      {duel && (
        <button className="quit" aria-label="Close game" onClick={close}>
          <X size={18} />
        </button>
      )}
      {board(me, 0)}
    </main>
  )
}

export function Review({
  word,
  spell,
  done,
  close,
}: {
  word: Word
  spell: boolean
  done: (pass: boolean) => void
  close: () => void
}) {
  const [options] = useState(() =>
    shuffled([word, ...shuffled(words.filter((w) => w !== word)).slice(0, 3)]),
  )
  const [input, set] = useState('')
  const [answer, submit] = useState('')
  const pass = answer === word.text
  function type(k: string) {
    if (answer) return
    if (k === 'Backspace') set(input.slice(0, -1))
    else if (k === 'Enter' && input.length === word.text.length) submit(input)
    else if (/^[A-Z]$/.test(k) && input.length < word.text.length) set(input + k)
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') return close()
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      if (answer && e.key === 'Enter') {
        e.preventDefault()
        return done(pass)
      }
      if (!spell || answer) return
      if (e.key === 'Enter') e.preventDefault()
      type(e.key.length === 1 ? e.key.toUpperCase() : e.key)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  return (
    <main className="game">
      <section className="board review">
        <div className="topline">
          <button aria-label="Close review" onClick={close}>
            <X size={18} />
          </button>
          Memory
        </div>
        <div className="clue">
          <small>{spell ? 'SPELL THE WORD' : 'CHOOSE THE MEANING'}</small>
          {spell ? <p>{word.clue}</p> : <h2>{word.text}</h2>}
        </div>
        {spell ? (
          <>
            <div className="letters">
              {[...word.text].map((_, i) => (
                <span
                  key={i}
                  className={
                    answer
                      ? input[i] === word.text[i]
                        ? 'yes'
                        : 'no'
                      : i === input.length
                        ? 'gap'
                        : ''
                  }
                >
                  {input[i] || ''}
                </span>
              ))}
            </div>
            <div className={'feedback ' + (pass ? 'good' : 'bad')} role="status">
              {answer && (pass ? 'Correct!' : 'The word is ' + word.text + '.')}
            </div>
            <Keyboard choose={type} letter="" correct={false} backspace={() => type('Backspace')} />
          </>
        ) : (
          <div className="list">
            {options.map((option) => (
              <button
                key={option.text}
                disabled={!!answer}
                className={
                  'row ' + (answer && option === word ? 'yes' : answer === option.text ? 'no' : '')
                }
                onClick={() => submit(option.text)}
              >
                {option.clue}
              </button>
            ))}
          </div>
        )}
        {answer ? (
          <button className="primary" onClick={() => done(pass)}>
            {pass ? 'Correct · Continue' : 'Review again later'}
          </button>
        ) : (
          spell && (
            <button
              className="primary"
              disabled={input.length !== word.text.length}
              onClick={() => submit(input)}
            >
              Check spelling
            </button>
          )
        )}
      </section>
    </main>
  )
}
