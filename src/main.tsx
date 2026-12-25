import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Globe2,
  ChevronDown,
  ChartNoAxesColumn,
  UserRound,
  Trophy,
  Settings,
  ArrowRight,
  Brain,
  ChevronRight,
  ChevronLeft,
  LockKeyhole,
  Check,
  Crown,
  Smile,
  Bot,
  Target,
  Clock3,
} from 'lucide-react'
import { Lobby, OnlineGame } from './Multiplayer'
import { invite, saved, type Session } from './online'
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
import { useStudy } from './study'
import { Lesson } from './Lesson'
import { Sheet, Reader, Dial, Chart, Dock, Library, Stats, type Tab } from './Controls'
import './style.css'
import './desktop.css'
import { Leaders } from './Leaders'
import './studio.css'

type Screen =
  | 'Learn'
  | 'Library'
  | 'Progress'
  | 'Chart'
  | 'Leaders'
  | 'Battle'
  | 'Ranks'
  | 'Profile'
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
    light: true,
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
function winner(r: Summary) {
  const op = r.opponent
  if (!op) return 0
  return Math.sign(r.correct - op.correct || op.time - r.time)
}
function App() {
  const [p, update] = useState(load)
  const study = useStudy()
  const [sheet, overlay] = useState('')
  const [menu, show] = useState('')
  const [forced, force] = useState<number | null>(null)
  function navigate(s: Screen) {
    show('')
    force(null)
    go(s)
    window.scrollTo(0, 0)
  }
  const close = () => overlay('')
  const [match, setMatch] = useState<Session | null>(saved)
  const [screen, go] = useState<Screen>(() =>
    invite() || location.hash === '#multiplayer' || saved()
      ? 'Multiplayer'
      : location.hash === '#leaderboard'
        ? 'Leaders'
        : 'Learn',
  )
  useEffect(() => {
    const target =
      screen === 'Leaders'
        ? '#leaderboard'
        : screen === 'Multiplayer'
          ? invite() && !match
            ? location.hash
            : '#multiplayer'
          : ''
    if (
      location.hash !== target &&
      (!location.hash ||
        !!invite() ||
        location.hash === '#multiplayer' ||
        location.hash === '#leaderboard')
    )
      history.replaceState(null, '', location.pathname + location.search + target)
  }, [screen, match])
  const [game, start] = useState<Run | null>(null)
  const [result, setResult] = useState<Summary | null>(null)
  const [review, openReview] = useState<Word | null>(null)
  const [temporary, temp] = useState(false)
  const [now, setNow] = useState(Date.now)
  const mastered = study.mastered + Object.values(p.memory).filter((r) => r.stage === 3).length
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
      ?.setAttribute('content', p.light ? '#f4f4f4' : '#151517')
  }, [p])
  useEffect(() => {
    window.scrollTo(0, 0)
    setNow(Date.now())
    if (screen === 'Memory') {
      const id = setInterval(() => setNow(Date.now()), 15000)
      return () => clearInterval(id)
    }
  }, [screen, game, review, match])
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
        .slice(0, mode === 'Speed Run' ? words.length : pageSize)
        .map((w) => ({ ...w, gap: Math.floor(Math.random() * w.text.length) }))
    }
    if (screen === 'Results') go(mode === 'Bot Battle' ? 'Battle' : 'Learn')
    start({ mode, deck, offset, seconds: p.seconds, opponent: p.opponent })
  }
  function record(w: Word, position: number) {
    if (!game) return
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
  if (match) return <OnlineGame session={match} close={() => setMatch(null)} />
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
  const active: Tab =
    screen === 'Multiplayer'
      ? 'Battle'
      : screen === 'Chart'
        ? 'Library'
        : ['Memory', 'Leaders', 'Ranks'].includes(screen)
          ? 'Progress'
          : screen === 'Results'
            ? 'Learn'
            : (screen as Tab)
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
  const multi = screen === 'Multiplayer'
  const timer = (
    <section className="panel time-options">
      <div>
        <b>Time per word</b>
        <strong>{p.seconds}s</strong>
      </div>
      <div className="presets">
        {[3, 5, 10, 15, 20, 30].map((time) => (
          <button
            type="button"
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
      <p>
        {multi
          ? '10 words. One guess per word. Your timer resets after each answer.'
          : 'Each word gets a fresh timer. The highest score wins. Speed breaks a tie.'}
      </p>
    </section>
  )
  const battle = multi ? (
    <Lobby seconds={p.seconds} timer={timer} open={setMatch} />
  ) : (
    <>
      <h1>Bot Battle</h1>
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
      {timer}
      <button className="primary" onClick={() => play('Bot Battle')}>
        Start battle <ArrowRight size={18} />
      </button>
      <button className="plain" onClick={() => go('Multiplayer')}>
        Play with a friend <ChevronRight size={16} />
      </button>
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
        Ranks combine illustrated lessons and English Journey. There are {words.length} Journey
        words and 72 illustrated entries in this release.
      </p>
      <button className="primary" onClick={() => go('Progress')}>
        View progress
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
      <button className="menuRow" onClick={() => overlay('Reader settings')}>
        <Settings /> Reader settings <ChevronRight />
      </button>
      {rankCard}
      <div className="stats">
        {[
          [p.seen.length + Object.keys(study.data.history).length, 'Words practiced'],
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
        Journey vocabulary
        <ChevronRight size={16} />
      </button>
      <p>
        {temporary || study.blocked
          ? 'Storage is blocked. Progress lasts for this session.'
          : 'Progress is saved in this browser on this device.'}
      </p>
    </>
  )
  function results(r: Summary) {
    const speed = r.mode === 'Speed Run',
      journey = r.mode === 'Journey'
    const win = winner(r),
      op = r.opponent
    const title = op
      ? win === 0
        ? 'Draw'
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
          {speed
            ? r.correct + (r.correct === 1 ? ' word' : ' words')
            : r.correct + '/' + r.total + ' correct'}
        </h2>
        {op ? (
          <div className="stats">
            {[
              ['You', r.correct, r.time],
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
        <button className="plain" onClick={() => go('Leaders')}>
          <ChartNoAxesColumn size={18} /> Weekly leaderboard
        </button>
        <button className="plain" onClick={() => go('Learn')}>
          Back to home
        </button>
      </div>
    )
  }
  return (
    <div
      className="shell studio"
      style={{ '--scale': study.data.size / 100 } as React.CSSProperties}
    >
      <header>
        <button className="brand" onClick={() => navigate('Learn')}>
          <svg width="33" height="33" viewBox="0 0 36 36" aria-hidden="true">
            <path d="M1 5L19 9L30 24L17 25Z" fill="#2F80ED" />
            <path d="M2 14L18 18L25 28L16 27Z" fill="#6fb3ff" />
            <path fill="#175fc9" d="M11 32L20 16Q28 4 33 12L36 15L31 16Q30 27 11 32" />
            <circle cx="28" cy="13" r="1.4" fill="white" />
          </svg>
          RikoWord
        </button>
        <button
          className="language"
          aria-label={'Language, ' + study.pack.name}
          onClick={() => overlay('Language')}
        >
          <Globe2 size={18} />
          {study.pack.name}
          <ChevronDown size={15} />
        </button>
        <button
          className="orb"
          aria-label="Reader settings"
          onClick={() => overlay('Reader settings')}
        >
          <Settings size={21} />
        </button>
      </header>
      <main
        key={screen}
        className={
          screen === 'Learn'
            ? 'practice'
            : screen === 'Chart'
              ? 'chartPage'
              : 'subpage ' + screen.toLowerCase() + '-page'
        }
      >
        {['Memory', 'Multiplayer'].includes(screen) && (
          <button
            className="back"
            onClick={() => navigate(screen === 'Memory' ? 'Progress' : 'Learn')}
          >
            <ChevronLeft size={17} />
            {screen === 'Memory' ? 'Progress' : 'Learn'}
          </button>
        )}
        {screen === 'Learn' ? (
          <Lesson
            key={study.pack.id + study.data.level}
            study={study}
            forced={forced}
            finish={() => force(null)}
            difficulty={() => show('Difficulty')}
          />
        ) : screen === 'Library' ? (
          <Library
            key={study.pack.id}
            study={study}
            chart={() => go('Chart')}
            practice={(i) => {
              force(i)
              go('Learn')
            }}
          />
        ) : screen === 'Chart' ? (
          <Chart
            study={study}
            practice={() => {
              study.patch({ lang: 'ja' })
              navigate('Learn')
            }}
          />
        ) : screen === 'Progress' ? (
          <Stats study={study} open={go} classic={() => play('Journey')} />
        ) : screen === 'Leaders' ? (
          <Leaders play={() => play('Journey')} />
        ) : screen === 'Battle' || multi ? (
          battle
        ) : screen === 'Ranks' ? (
          rankList
        ) : screen === 'Profile' ? (
          profile
        ) : screen === 'Memory' ? (
          memory
        ) : (
          result && results(result)
        )}
      </main>
      <Dock
        tab={active}
        menu={menu}
        show={show}
        navigate={navigate}
        study={study}
        speed={() => play('Speed Run')}
      />
      {sheet && (
        <Sheet title={sheet} close={close}>
          {sheet === 'Language' ? (
            <Dial
              study={study}
              done={() => {
                close()
                navigate('Learn')
              }}
            />
          ) : (
            <Reader study={study} light={p.light} theme={(light) => tweak({ light })} />
          )}
        </Sheet>
      )}
      {(study.notice || study.blocked) && (
        <div className="snack" role="status">
          {study.notice || 'Storage blocked. Progress lasts for this session.'}
        </div>
      )}
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
