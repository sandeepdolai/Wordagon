import React, { useEffect, useState, useRef } from 'react'
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Clock3,
  Copy,
  Globe2,
  KeyRound,
  Swords,
  Trophy,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react'
import { abandon, connect, invite, useMatch, type Session } from './online'
import { BattleArt, Keyboard, Bar, Tiles } from './Game'
import './online.css'

const choices = [
  ['quick', 'Quick match', 'Find a player online', Globe2],
  ['create', 'Create room', 'Invite a friend', UsersRound],
  ['join', 'Join room', 'Enter a room code', KeyRound],
] as const
type Choice = (typeof choices)[number][0]
export function Lobby({
  seconds,
  timer,
  open,
}: {
  seconds: number
  timer: React.ReactNode
  open: (s: Session) => void
}) {
  const [choice, pick] = useState<Choice>(invite() ? 'join' : 'quick')
  const [code, type] = useState(invite)
  const [busy, wait] = useState(false)
  const [error, fail] = useState('')
  const mounted = useRef(true)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])
  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (busy) return
    wait(true)
    fail('')
    try {
      const s = await connect(choice, seconds, code)
      if (mounted.current) open(s)
      else abandon(s)
    } catch (err) {
      fail((err as Error).message)
      wait(false)
    }
  }
  return (
    <>
      <h1>Multiplayer</h1>
      <div className="list opponents online-modes">
        {choices.map(([value, title, label, Icon], i) => (
          <button
            key={value}
            className="row"
            aria-pressed={choice === value}
            disabled={busy}
            onClick={() => {
              pick(value)
              fail('')
            }}
          >
            <div className={'avatar online-icon icon-' + i}>
              <Icon size={24} />
            </div>
            <div>
              <b>{title}</b>
              <span>{label}</span>
            </div>
            <div className="radio">{choice === value && <Check size={15} />}</div>
          </button>
        ))}
      </div>
      <form className="match-form" onSubmit={submit}>
        {choice === 'join' ? (
          <section className="panel join-panel">
            <label htmlFor="room-code">Room code</label>
            <input
              id="room-code"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              placeholder="ABC123"
              value={code}
              onChange={(e) => {
                type(
                  e.target.value
                    .toUpperCase()
                    .replace(/[^A-Z0-9]/g, '')
                    .slice(0, 6),
                )
                fail('')
              }}
            />
            <p>Use the six characters from your friend. The host sets the timer.</p>
          </section>
        ) : (
          timer
        )}
        {error && (
          <p role="alert" className="match-error">
            {error}
          </p>
        )}
        <button
          className="primary"
          type="submit"
          disabled={busy || (choice === 'join' && code.length !== 6)}
        >
          {busy
            ? 'Connecting…'
            : choice === 'quick'
              ? 'Find opponent'
              : choice === 'create'
                ? 'Get invite code'
                : 'Join match'}{' '}
          <ArrowRight size={18} />
        </button>
      </form>
    </>
  )
}

function InviteCode({ room }: { room: string }) {
  const [copied, set] = useState('')
  const link = location.origin + location.pathname + location.search + '#room=' + room
  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      set('Copied')
      setTimeout(() => set(''), 2200)
    } catch {
      set('Manual')
    }
  }
  return (
    <div className="invite-code panel">
      <small>ROOM CODE</small>
      <strong>{room}</strong>
      {copied === 'Manual' ? (
        <input aria-label="Invite link" readOnly onFocus={(e) => e.target.select()} value={link} />
      ) : (
        <button onClick={copy} className="primary">
          {copied ? <Check size={17} /> : <Copy size={17} />}
          {copied || 'Copy invite link'}
        </button>
      )}
    </div>
  )
}
function formatWait(ms: number) {
  const sec = Math.ceil(Math.max(0, ms) / 1000)
  return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0')
}
function Pair({ found = false }: { found?: boolean }) {
  return (
    <div className={'pair' + (found ? ' found' : '')} aria-hidden="true">
      <span>
        <UserRound size={30} />
      </span>
      <Swords size={26} />
      <span>{found ? <UserRound size={30} /> : <b>?</b>}</span>
    </div>
  )
}
export function OnlineGame({
  session,
  close,
  record,
}: {
  session: Session
  close: () => void
  record: (text: string, correct: boolean) => void
}) {
  const { state: s, now, offline, busy, fatal, exit, act } = useMatch(session, close)
  const last = useRef('')
  useEffect(() => {
    if (!s?.feedback) return
    const key = s.round + '-' + s.me.pos
    if (last.current === key) return
    last.current = key
    record(s.feedback.word, s.feedback.correct)
  }, [s?.round, s?.me.pos, s?.feedback])
  const [confirm, ask] = useState(false)
  useEffect(() => {
    ask(false)
  }, [s?.phase])
  const quick = session.room.includes('-')
  const left = s ? s.since + s.seconds * 1000 - now : 0
  const countdown = s?.phase === 'playing' && s.start > now
  const revealing = s && s.me.pos > 0 && s.since > now ? s.feedback : null
  function quit() {
    if (s?.phase === 'playing') ask(true)
    else exit()
  }
  function send(key: string) {
    if (
      !confirm &&
      !busy &&
      !offline &&
      s?.phase === 'playing' &&
      s.puzzle &&
      now >= s.since &&
      left > 0
    )
      act('guess', key)
  }
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.repeat || e.metaKey || e.altKey || e.ctrlKey) return
      if (e.key === 'Escape') {
        if (confirm) ask(false)
        else quit()
        return
      }
      if (s?.phase === 'playing' && /^[a-z]$/i.test(e.key)) {
        e.preventDefault()
        send(e.key.toUpperCase())
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  const network = offline ? (
    <p className="network-hint" role="status">
      Connection interrupted. Reconnecting…
    </p>
  ) : null
  const back = (
    <button className="plain" onClick={exit}>
      <ChevronLeft size={17} />
      Back to multiplayer
    </button>
  )
  function frame(children: React.ReactNode) {
    return (
      <main className="game">
        <section className="match-stage">
          {children}
          {network}
        </section>
      </main>
    )
  }
  if (fatal || s?.phase === 'closed')
    return frame(
      <>
        <Swords size={44} />
        <h1>{fatal || 'Opponent left'}</h1>
        {back}
      </>,
    )
  if (!s)
    return frame(
      <>
        <h2>Reconnecting…</h2>
        {back}
      </>,
    )
  const { me, other, phase, puzzle, seconds } = s
  if (phase === 'waiting' || !other)
    return frame(
      <>
        <Pair />
        <h1>{quick ? 'Finding an opponent…' : 'Invite a friend'}</h1>
        <p>
          {quick
            ? 'Looking for another player with the same timer.'
            : 'Share the code or link with your friend.'}
        </p>
        <div className="match-rules">
          <Clock3 size={16} /> {seconds}s per word · 10 words
        </div>
        {!quick && <InviteCode room={session.room} />}
        <p role="status" className="match-pulse">
          {quick ? 'Searching' : 'Waiting for your friend'} · {formatWait(s.expires - now)}
        </p>
        <button className="plain" onClick={exit}>
          Cancel
        </button>
      </>,
    )
  if (phase === 'ready')
    return frame(
      <>
        <Pair found />
        <h1>Opponent found</h1>
        <div className="match-rules">
          <Clock3 size={16} /> {seconds}s per word · 10 words
        </div>
        <p>One guess per word. Each correct letter earns 100 points. Faster time breaks a tie.</p>
        <p className={other.ready ? 'good' : ''}>
          {other.ready ? 'Opponent ready' : 'Waiting for opponent'}
        </p>
        <button className="primary" onClick={() => act('ready')} disabled={busy || me.ready}>
          {me.ready ? 'You’re ready' : 'Ready to play'}
        </button>
        <button className="plain" onClick={exit}>
          Leave room
        </button>
      </>,
    )
  if (countdown)
    return frame(
      <>
        <Pair found />
        <h2>Get ready</h2>
        <strong className="count-number" key={Math.ceil((s.start - now) / 1000)}>
          {Math.ceil((s.start - now) / 1000)}
        </strong>
        <p>10 words · {seconds}s each</p>
      </>,
    )
  if (phase === 'done' && !revealing) {
    const result = me.hits - other.hits || other.elapsed - me.elapsed
    return frame(
      <>
        {result > 0 ? <Trophy size={58} color="#ffcb53" /> : <Swords size={48} />}
        <h1>{result === 0 ? 'Draw' : result > 0 ? 'Victory!' : 'Opponent wins'}</h1>
        <p>{me.hits === other.hits && result ? 'Decided by time' : me.hits + ' of 10 correct'}</p>
        <div className="stats">
          {[me, other].map((p, i) => (
            <div key={i} className="panel">
              <span>{i ? 'Opponent' : 'You'}</span>
              <strong>{p.hits * 100} pts</strong>
              <span>{(p.elapsed / 1000).toFixed(2)}s</span>
            </div>
          ))}
        </div>
        {s.left ? (
          <p>Opponent left</p>
        ) : (
          <>
            {other.again && <p className="good">Opponent requested a rematch</p>}
            <button className="primary" disabled={busy || me.again} onClick={() => act('again')}>
              {me.again ? 'Waiting for opponent…' : 'Rematch'}
            </button>
          </>
        )}
        {back}
      </>,
    )
  }
  const word = revealing
    ? { text: revealing.word, gap: revealing.gap, clue: revealing.clue }
    : puzzle
  const q = Math.min(10, me.pos + (revealing ? 0 : 1))
  return (
    <main className="game online-game">
      <section className="board timed" inert={confirm} aria-label="Online battle">
        <div className="topline">
          <button aria-label="Exit game" onClick={quit}>
            <X size={18} />
          </button>
          <Bar fraction={q / 10} />
          <span>{q}/10</span>
        </div>
        <div className="versus">
          <div>
            You <b>{me.hits * 100}</b>
            <small>{me.pos}/10</small>
          </div>
          <small>VS</small>
          <div>
            Opponent <b>{other.hits * 100}</b>
            <small>{other.pos}/10</small>
          </div>
        </div>
        {word ? (
          <>
            <div className={'timer ' + (left <= 3000 ? 'bad' : '')}>
              <Clock3 size={16} />
              {Math.min(seconds, Math.ceil(Math.max(0, left) / 1000))}s
              <Bar fraction={left / (seconds * 1000)} />
            </div>
            <BattleArt clue={word.clue} />
            <div className="clue">
              <p>{word.clue}</p>
            </div>
            <Tiles
              word={word}
              value={revealing ? revealing.word[revealing.gap] : ''}
              won={!!revealing?.correct}
            />
            <div
              className={'feedback ' + (revealing ? (revealing.correct ? 'good' : 'bad') : '')}
              role="status"
            >
              {offline
                ? 'Reconnecting…'
                : revealing
                  ? revealing.correct
                    ? 'Correct! +100 points'
                    : (revealing.guess ? 'Missed · ' : 'Time’s up · ') + revealing.word
                  : busy
                    ? 'Checking…'
                    : left <= 0
                      ? 'Time’s up!'
                      : 'Choose the missing letter.'}
            </div>
            <Keyboard
              choose={send}
              letter={revealing ? revealing.guess : ''}
              correct={!!revealing?.correct}
            />
          </>
        ) : (
          <div className="wait">
            <Check size={32} />
            <h2>Finished</h2>
            <p>{offline ? 'Reconnecting…' : 'Waiting for opponent…'}</p>
          </div>
        )}
      </section>
      {confirm && (
        <div className="match-cover">
          <section role="dialog" aria-label="Leave match?" aria-modal="true" className="panel info">
            <h2>Leave match?</h2>
            <p>This ends the match for both players. Your timer is still running.</p>
            <button autoFocus className="primary" onClick={() => ask(false)}>
              Keep playing
            </button>
            <button className="plain" onClick={exit}>
              Leave match
            </button>
          </section>
        </div>
      )}
    </main>
  )
}
