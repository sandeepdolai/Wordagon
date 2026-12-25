import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  House,
  ChartNoAxesColumn,
  Swords,
  UserRound,
  Trophy,
  Settings,
  ArrowRight,
  Brain,
  Zap,
  ChevronRight,
  ChevronLeft,
  LockKeyhole,
  Check,
  Crown,
  Smile,
  Bot,
  Sun,
  Moon,
  Target,
  Clock3,
  UsersRound,
} from 'lucide-react'
import { Badge } from './Badge'
import { Game, Review } from './Game'
import {
  words,
  ranks,
  bots,
  shuffled,
  type Word,
  type Mode,
  type Run,
  type Summary,
} from './content'
import { JourneyArt } from './JourneyArt'
import './style.css'
import './desktop.css'
import { Leaders } from './Leaders'

type Screen =
  | 'Home'
  | 'Leaders'
  | 'Battle'
  | 'Ranks'
  | 'Profile'
  | 'Settings'
  | 'Multiplayer'
  | 'Memory'
  | 'Results'
type Recall = { due: number; stage: number }
type Profile = {
  progress: number
  light: boolean
  seen: string[]
  memory: Record<string, Recall>
  best: number
  matches: number
  wins: number
  seconds: number
  opponent: number
}
// Preserve progress from before the rename.
const storage = 'wordagon-v2'
const pageSize = 10
const day = 86400000
function load(): Profile {
  const p: Profile = {
    progress: 0,
    light: false,
    seen: [],
    memory: {},
    best: 0,
    matches: 0,
    wins: 0,
    seconds: 10,
    opponent: 1,
  }
  try {
    const data = JSON.parse(localStorage.getItem(storage) || 'null')
    const history = data?.seen ?? JSON.parse(localStorage.getItem('wordagon-practice') || '[]')
    if (Array.isArray(history))
      p.seen = words.filter((w) => history.includes(w.text)).map((w) => w.text)
    if (data) {
      p.light = data.light === true
      for (const field of ['best', 'matches', 'wins', 'progress', 'seconds', 'opponent'] as const)
        if (Number.isSafeInteger(data[field]) && data[field] >= 0) p[field] = data[field]
      if (p.progress > words.length) p.progress = 0
      if (p.seconds < 2 || p.seconds > 60) p.seconds = 10
      if (!bots[p.opponent]) p.opponent = 1
      for (const text of p.seen) {
        const item = data.memory?.[text]
        if (item && [1, 2, 3].includes(item.stage) && Number.isFinite(item.due))
          p.memory[text] = item
      }
    }
  } catch {}
  return p
}
function Robot() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      strokeWidth="2"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <rect x="5" y="7.5" width="14" height="10" rx="3.5" />
      <path d="M12 6v1M10 12v.6M14 12v.6" />
    </svg>
  )
}
const links = [
  ['Home', House],
  ['Battle', Swords],
  ['Leaders', ChartNoAxesColumn],
  ['Ranks', Trophy],
  ['Profile', UserRound],
] as const
const modes = [
  ['Bot Battle', '3 opponents', Robot],
  ['Speed Run', '60 seconds', Zap],
  ['Multiplayer', 'Play together', Swords],
  ['Memory', 'Your vocabulary', Brain],
] as const
function winner(r: Summary) {
  const op = r.opponent
  if (!op) return 0
  return Math.sign(r.correct - op.correct || op.time - r.time)
}
function App() {
  const [p, update] = useState(load)
  const [screen, go] = useState<Screen>(() =>
    location.hash === '#leaderboard' ? 'Leaders' : 'Home',
  )
  useEffect(() => {
    const target = screen === 'Leaders' ? '#leaderboard' : ''
    if (location.hash !== target && (!location.hash || location.hash === '#leaderboard'))
      history.replaceState(null, '', location.pathname + location.search + target)
  }, [screen])
  const [game, start] = useState<Run | null>(null)
  const [result, setResult] = useState<Summary | null>(null)
  const [review, openReview] = useState<Word | null>(null)
  const [temporary, temp] = useState(false)
  const [now, setNow] = useState(Date.now)
  const mastered = Object.values(p.memory).filter((r) => r.stage === 3).length
  const tier = ranks.reduce((last, r, i) => (mastered >= r.min ? i : last), 0)
  const rank = ranks[tier],
    next = ranks[tier + 1]
  const level = Math.min(words.length / pageSize, Math.floor(p.progress / pageSize) + 1)
  const practiced = p.seen.map((key) => words.find((w) => w.text === key)!).filter(Boolean)
  // Stage 1 tests spelling now. Stage 2 waits for a full day before recall.
  const due = practiced.filter(
    (w) => !p.memory[w.text] || (p.memory[w.text].due <= now && p.memory[w.text].stage < 3),
  )
  const waiting = practiced.filter((w) => p.memory[w.text]?.due > now && p.memory[w.text].stage < 3)
  const tweak = (values: Partial<Profile>) => update((old) => ({ ...old, ...values }))
  useEffect(() => {
    try {
      localStorage.setItem(storage, JSON.stringify(p))
    } catch {
      temp(true)
    }
    document.documentElement.classList.toggle('light', p.light)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', p.light ? '#f5f5f7' : '#09090b')
  }, [p])
  useEffect(() => {
    window.scrollTo(0, 0)
    setNow(Date.now())
    if (screen === 'Memory') {
      const id = setInterval(() => setNow(Date.now()), 15000)
      return () => clearInterval(id)
    }
  }, [screen, game, review])
  function play(mode: Mode, replay = false) {
    let deck = words.slice(0, pageSize),
      offset = 0
    if (mode === 'Journey') {
      const position = replay || p.progress === words.length ? 0 : p.progress
      offset = position % pageSize
      deck = words.slice(position - offset, position - offset + pageSize)
      if (!position && p.progress) tweak({ progress: 0 })
    } else if (mode === 'Memory') {
      deck = shuffled(practiced).slice(0, pageSize)
      if (!deck.length) return play('Journey')
    } else {
      deck = shuffled(words)
        .slice(
          0,
          mode === 'Speed Run' ? words.length : mode === 'Multiplayer' ? pageSize * 2 : pageSize,
        )
        .map((w) => ({ ...w, gap: Math.floor(Math.random() * w.text.length) }))
    }
    if (screen === 'Results')
      go(mode === 'Bot Battle' ? 'Battle' : mode === 'Multiplayer' ? 'Multiplayer' : 'Home')
    start({ mode, deck, offset, seconds: p.seconds, opponent: p.opponent })
  }
  function record(w: Word, position: number) {
    if (!game || game.mode === 'Multiplayer') return
    update((old) => ({
      ...old,
      seen: old.seen.includes(w.text) ? old.seen : [...old.seen, w.text],
      progress: game.mode === 'Journey' ? words.indexOf(game.deck[0]) + position : old.progress,
    }))
  }
  function finish(summary: Summary) {
    if (summary.mode === 'Speed Run') tweak({ best: Math.max(p.best, summary.correct) })
    if (summary.mode === 'Bot Battle')
      tweak({ matches: p.matches + 1, wins: p.wins + Number(winner(summary) > 0) })
    setResult(summary)
    start(null)
    go('Results')
  }
  function reviewed(pass: boolean) {
    if (!review) return
    const key = review.text,
      old = p.memory[key]
    if (pass) {
      const stage = Math.min(3, (old?.stage || 0) + 1)
      tweak({ memory: { ...p.memory, [key]: { stage, due: stage === 2 ? Date.now() + day : 0 } } })
    } else if (old) {
      const { [key]: removed, ...rest } = p.memory
      tweak({ memory: rest })
    }
    openReview(null)
  }
  // Keep the game outside the shell so the global nav never covers the keys.
  if (game) return <Game run={game} record={record} close={() => start(null)} finish={finish} />
  if (review)
    return (
      <Review
        word={review}
        spell={!!p.memory[review.text]}
        done={reviewed}
        close={() => openReview(null)}
      />
    )
  const active = screen === 'Multiplayer' ? 'Battle' : screen
  const nav = (
    <nav aria-label="Main">
      {links.map(([label, Icon]) => (
        <button
          key={label}
          aria-label={label === 'Leaders' ? 'Leaderboard' : undefined}
          aria-current={active === label ? 'page' : undefined}
          onClick={() => go(label)}
        >
          <Icon size={18} />
          {label}
        </button>
      ))}
    </nav>
  )
  const rankCard = (
    <button
      className="rank-card panel"
      onClick={() => go('Ranks')}
      style={{ '--rank': rank.color } as React.CSSProperties}
    >
      <small>YOUR RANK</small>
      <strong>{rank.name}</strong>
      <Badge tier={tier} />
      <span>
        {mastered.toLocaleString('en-US')} {mastered === 1 ? 'word' : 'words'} mastered
      </span>
      <div className="track">
        <div
          style={{
            width: (next ? (100 * (mastered - rank.min)) / (next.min - rank.min) : 100) + '%',
          }}
        />
      </div>
      <span>
        {next
          ? (next.min - mastered).toLocaleString('en-US') +
            (next.min - mastered === 1 ? ' word to ' : ' words to ') +
            next.name
          : 'All ranks unlocked'}
      </span>
    </button>
  )
  const complete = p.progress === words.length
  const home = (
    <div className="home">
      <button className="journey" onClick={() => play('Journey')}>
        <JourneyArt />
        <small>
          JOURNEY<i> · LEVEL {level}</i>
        </small>
        <b className="level-title">Level {level}</b>
        <strong>
          {complete ? 'Play again' : 'Continue playing'}
          <ArrowRight size={18} />
        </strong>
        <span>
          {complete
            ? 'Replay your journey.'
            : p.progress % 10
              ? 'Resume at word ' + ((p.progress % 10) + 1) + ' of 10.'
              : 'Discover your next words.'}
          <ArrowRight size={17} />
        </span>
      </button>
      {rankCard}
      <section className="modes">
        <h2>Game modes</h2>
        {modes.map(([name, label, Icon]) => (
          <button
            className="panel mode"
            key={name}
            onClick={() => {
              if (name === 'Speed Run') play(name)
              else go(name === 'Bot Battle' ? 'Battle' : name)
            }}
          >
            <Icon size={24} />
            <ChevronRight className="mode-arrow" size={18} />
            <b>{name}</b>
            <span>{label}</span>
          </button>
        ))}
      </section>
    </div>
  )
  const multi = screen === 'Multiplayer'
  const battle = (
    <>
      <h1>{multi ? 'Multiplayer' : 'Bot Battle'}</h1>
      {multi ? (
        <section className="panel info">
          <UsersRound />
          <h2>Two players, one screen</h2>
          <p>Take turns on one keyboard. Each player gets 10 different words.</p>
          <p>
            Player 1 goes first. Pass the device after each word. The timer waits until the next
            player is ready.
          </p>
        </section>
      ) : (
        <div className="list opponents">
          {bots.map((b, i) => {
            const Symbol = [Smile, Bot, Crown][i]
            return (
              <button
                className="row"
                key={b.name}
                aria-pressed={p.opponent === i}
                onClick={() => tweak({ opponent: i })}
              >
                <div className={'avatar bot' + i}>
                  <Symbol size={25} />
                </div>
                <div>
                  <b>{b.name}</b>
                  <span>{b.skill}</span>
                </div>
                <div className="radio">{i === p.opponent && <Check size={15} />}</div>
              </button>
            )
          })}
        </div>
      )}
      <section className="panel time-options">
        <div>
          <b>Time per word</b>
          <strong>{p.seconds}s</strong>
        </div>
        <div className="presets">
          {[3, 5, 10, 15, 20, 30].map((time) => (
            <button
              key={time}
              aria-pressed={p.seconds === time}
              onClick={() => tweak({ seconds: time })}
            >
              {time}s
            </button>
          ))}
        </div>
        <label>
          Custom time
          <input
            type="range"
            min="2"
            max="60"
            value={p.seconds}
            onChange={(e) => tweak({ seconds: +e.target.value })}
          />
        </label>
        <p>Each word gets a fresh timer. The highest score wins. Speed breaks a tie.</p>
      </section>
      <button className="primary" onClick={() => play(multi ? 'Multiplayer' : 'Bot Battle')}>
        Start battle <ArrowRight size={18} />
      </button>
      {!multi && (
        <button className="plain" onClick={() => go('Multiplayer')}>
          Play with a friend <ChevronRight size={16} />
        </button>
      )}
    </>
  )
  const rankList = (
    <>
      <h1>Ranks</h1>
      <p>
        Master a word by choosing its meaning, spelling it from memory and spelling it again at
        least a day later.
      </p>
      <div className="list">
        {ranks.map((r, i) => (
          <div key={r.name} className="row rank-row">
            <Badge tier={i} />
            <div>
              <b style={{ color: p.light ? r.shadow : r.color }}>{r.name}</b>
              <span>
                {r.min.toLocaleString('en-US')}
                {i < 7 ? '–' + (ranks[i + 1].min - 1).toLocaleString('en-US') : ''} mastered words
              </span>
            </div>
            {i === tier ? (
              <span className="current">Current</span>
            ) : i < tier ? (
              <Check size={17} />
            ) : (
              <LockKeyhole size={16} />
            )}
          </div>
        ))}
      </div>
      <p>
        This release includes {words.length} words across {words.length / 10} levels. Silver starts
        at 500.
      </p>
      <button className="primary" onClick={() => go('Memory')}>
        Review words
      </button>
    </>
  )
  const memory = (
    <>
      <h1>Memory</h1>
      {!practiced.length ? (
        <section className="panel info">
          <Brain />
          <h2>Your first word</h2>
          <p>
            Complete a word in Journey to add it here. Review its meaning and spelling to build your
            rank.
          </p>
          <button className="primary" onClick={() => play('Journey')}>
            Continue playing <ArrowRight size={18} />
          </button>
        </section>
      ) : (
        <>
          <section className="panel info">
            <h2>
              {due.length
                ? due.length + ' ready to review'
                : waiting.length
                  ? 'Recall scheduled'
                  : 'All caught up'}
            </h2>
            <p>
              {due.length
                ? 'Choose the meaning, spell the word, then recall it again after 24 hours.'
                : waiting.length
                  ? 'Your next spelling check is due ' +
                    new Date(
                      Math.min(...waiting.map((w) => p.memory[w.text].due)),
                    ).toLocaleString() +
                    '.'
                  : 'Keep practicing or discover more words in Journey.'}
            </p>
            {due.length > 0 && (
              <button className="primary" onClick={() => openReview(due[0])}>
                Start review <ArrowRight size={18} />
              </button>
            )}
            <button className="plain" onClick={() => play('Memory')}>
              Practice missing letters
            </button>
          </section>
          <h2>Your vocabulary</h2>
          <div className="list">
            {practiced.map((w) => {
              const r = p.memory[w.text],
                isReady = due.includes(w)
              return (
                <button
                  key={w.text}
                  className="row word-row"
                  disabled={!isReady}
                  onClick={() => openReview(w)}
                >
                  <div>
                    <b>{r && isReady ? 'Spelling challenge' : w.text.toLowerCase()}</b>
                    <span>{w.clue}</span>
                  </div>
                  {isReady ? (
                    <ChevronRight size={18} />
                  ) : r.stage === 3 ? (
                    <Check className="good" size={18} />
                  ) : (
                    <Clock3 size={18} />
                  )}
                </button>
              )
            })}
          </div>
        </>
      )}
    </>
  )
  const profile = (
    <>
      <div className="profile">
        <div className="avatar">
          <UserRound size={36} />
        </div>
        <h1>Guest player</h1>
      </div>
      {rankCard}
      <div className="stats">
        {[
          [p.seen.length, 'Words practiced'],
          [level, 'Journey level'],
          [p.best, 'Speed Run best'],
          [p.wins + ' / ' + p.matches, 'Bot battles won'],
        ].map(([n, label]) => (
          <div key={label} className="panel">
            <strong>{n}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <button className="row" onClick={() => go('Memory')}>
        <Brain size={20} />
        Your vocabulary
        <ChevronRight size={16} />
      </button>
      <p>
        {temporary
          ? 'Storage is blocked. Progress lasts for this session.'
          : 'Progress is saved in this browser on this device.'}
      </p>
    </>
  )
  const settings = (
    <>
      <h1>Settings</h1>
      <section className="panel info">
        <h2>Appearance</h2>
        <div className="themes">
          {['Dark', 'Light'].map((label, i) => (
            <button
              key={label}
              aria-pressed={p.light === !!i}
              onClick={() => tweak({ light: !!i })}
            >
              {i ? <Sun size={18} /> : <Moon size={18} />}
              {label}
            </button>
          ))}
        </div>
      </section>
      <button className="row" onClick={() => go('Battle')}>
        <Clock3 size={19} />
        Time per word<span>{p.seconds}s</span>
        <ChevronRight size={16} />
      </button>
      <button className="primary" onClick={() => go('Home')}>
        Done
      </button>
    </>
  )
  function results(r: Summary) {
    const duel = r.mode === 'Multiplayer',
      speed = r.mode === 'Speed Run',
      journey = r.mode === 'Journey'
    const win = winner(r),
      op = r.opponent
    const title = op
      ? win === 0
        ? 'Draw'
        : duel
          ? win > 0
            ? 'Player 1 wins'
            : 'Player 2 wins'
          : win > 0
            ? 'Victory!'
            : op.name + ' wins'
      : speed
        ? 'Time’s up!'
        : journey
          ? 'Level complete!'
          : 'Practice complete!'
    return (
      <div className="results">
        {journey ? (
          <Badge tier={tier} />
        ) : win > 0 ? (
          <Trophy size={54} color="#e8b94f" />
        ) : (
          <Target size={54} />
        )}
        <h1>{title}</h1>
        <h2>
          {duel
            ? 'Final scores'
            : speed
              ? r.correct + (r.correct === 1 ? ' word' : ' words')
              : r.correct + '/' + r.total + ' correct'}
        </h2>
        {op ? (
          <div className="stats">
            {[
              [duel ? 'Player 1' : 'You', r.correct, r.time],
              [op.name, op.correct, op.time],
            ].map(([name, hits, time]) => (
              <div className="panel" key={name}>
                <span>{name}</span>
                <strong>{+hits * 100} pts</strong>
                <span>{(+time / 1000).toFixed(2)}s</span>
              </div>
            ))}
          </div>
        ) : (
          <p>
            {r.correct * 100} points · {r.errors} incorrect {r.errors === 1 ? 'guess' : 'guesses'}
          </p>
        )}
        <button className="primary" onClick={() => play(r.mode)}>
          {op ? 'Rematch' : journey && !complete ? 'Next level' : 'Play again'}
        </button>
        {!duel && (
          <button className="plain" onClick={() => go('Leaders')}>
            <ChartNoAxesColumn size={18} /> Weekly leaderboard
          </button>
        )}
        <button className="plain" onClick={() => go('Home')}>
          Back to home
        </button>
      </div>
    )
  }
  return (
    <div className="shell">
      <header>
        <button className="brand" onClick={() => go('Home')}>
          RikoWord
        </button>
        {nav}
        <button className="gear" aria-label="Settings" onClick={() => go('Settings')}>
          <Settings size={17} />
        </button>
        <button className="account" aria-label="Guest profile" onClick={() => go('Profile')}>
          <UserRound size={17} />
        </button>
      </header>
      <main
        key={screen}
        className={screen === 'Home' ? 'landing' : 'subpage ' + screen.toLowerCase() + '-page'}
      >
        {screen !== 'Home' &&
          screen !== 'Results' &&
          screen !== 'Leaders' &&
          screen !== 'Profile' &&
          screen !== 'Battle' &&
          screen !== 'Ranks' && (
            <button className="back" onClick={() => go('Home')}>
              <ChevronLeft size={17} />
              Home
            </button>
          )}
        {screen === 'Home' ? (
          home
        ) : screen === 'Leaders' ? (
          <Leaders play={() => play('Journey')} />
        ) : screen === 'Battle' || multi ? (
          battle
        ) : screen === 'Ranks' ? (
          rankList
        ) : screen === 'Settings' ? (
          settings
        ) : screen === 'Profile' ? (
          profile
        ) : screen === 'Memory' ? (
          memory
        ) : (
          result && results(result)
        )}
      </main>
      <footer>{nav}</footer>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
