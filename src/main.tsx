import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Globe2,
  ChevronDown,
  ChartNoAxesColumn,
  Trophy,
  Settings,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  LockKeyhole,
  Check,
  Crown,
  Smile,
  Bot,
  Target,
  Shield,
  Infinity as InfinityIcon,
} from 'lucide-react'
import { Lobby, OnlineGame } from './Multiplayer'
import { invite, saved, type Session } from './online'
import { Badge } from './Badge'
import { Game } from './Game'
import { words, ranks, bots, shuffled, type Mode, type Run, type Summary } from './content'
import { ModeSwitch, Path } from './Path'
import { feedback, useStudy } from './study'
import { Lesson } from './Lesson'
import {
  Sheet,
  Dial,
  Chart,
  Dock,
  Library,
  Stats,
  SettingsPanel,
  type PreviewAuth,
  type SettingsSection,
  type Tab,
} from './Controls'
import type { PreviewUser } from './AuthSheet'
import type { PlanTier } from './PlanSheet'
import { StreakSheet } from './StreakSheet'
import { t } from './locales'
import { useAccount } from './cloud'
import './style.css'
import './desktop.css'
import { Leaders } from './Leaders'
import './studio.css'
import './unified.css'

type Screen =
  | 'Learn'
  | 'Library'
  | 'Progress'
  | 'Chart'
  | 'Leaders'
  | 'Battle'
  | 'Ranks'
  | 'Multiplayer'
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
  const [previewPlan, setPreviewPlan] = useState<PlanTier>(() => {
    try {
      const savedPlan = sessionStorage.getItem('rikoword-plan-preview-v1')
      if (savedPlan === 'monthly' || savedPlan === 'yearly' || savedPlan === 'free') return savedPlan
    } catch {}
    return 'free'
  })
  useEffect(() => {
    try {
      sessionStorage.setItem('rikoword-plan-preview-v1', previewPlan)
    } catch {}
  }, [previewPlan])
  const study = useStudy(p, previewPlan !== 'free')
  const { data, patch } = study
  const account = useAccount({
    studyData: data,
    applyStudy: study.replace,
    statsData: {
      best: p.best,
      matches: p.matches,
      wins: p.wins,
      seconds: p.seconds,
      opponent: p.opponent,
      light: p.light,
    },
    applyStats: (next) => update((old) => ({ ...old, ...next })),
  })
  const [previewUser, setPreviewUser] = useState<PreviewUser | null>(() => {
    try {
      const savedPreview = JSON.parse(sessionStorage.getItem('rikoword-login-preview-v1') || 'null')
      if (savedPreview && savedPreview.method && savedPreview.contact && savedPreview.name) return savedPreview
    } catch {}
    return null
  })
  useEffect(() => {
    try {
      if (previewUser) sessionStorage.setItem('rikoword-login-preview-v1', JSON.stringify(previewUser))
      else sessionStorage.removeItem('rikoword-login-preview-v1')
    } catch {}
  }, [previewUser])
  const previewAuth: PreviewAuth = {
    user: previewUser,
    onSignIn: setPreviewUser,
    onSignOut: () => setPreviewUser(null),
  }
  const [settingsSection, setSettingsSection] = useState<SettingsSection>('home')
  const [rechargeSignal, setRechargeSignal] = useState(0)
  const [session, reset] = useState(0)
  function selectMode(mode: typeof data.mode) {
    if (mode === data.mode && forced === null) return
    force(null)
    patch({ mode })
    reset((n) => n + 1)
  }
  function battleAttempt(text: string, correct: boolean) {
    study.battleWord(text, correct)
    feedback(correct, data.feedback)
  }
  const [sheet, overlay] = useState('')
  const [menu, show] = useState('')
  const [forced, force] = useState<number[] | null>(null)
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
  const [temporary, temp] = useState(false)
  const mastered = study.mastered
  const tier = ranks.reduce((last, r, i) => (mastered >= r.min ? i : last), 0)
  const rank = ranks[tier],
    next = ranks[tier + 1]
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
    document.documentElement.lang = study.native
  }, [study.native])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen, game, match])
  function play(mode: Mode) {
    const deck = shuffled(words)
      .slice(0, mode === 'Speed Run' ? words.length : pageSize)
      .map((w) => ({ ...w, gap: Math.floor(Math.random() * w.text.length) }))
    if (screen === 'Results') navigate(mode === 'Bot Battle' ? 'Battle' : 'Learn')
    start({ mode, deck, offset: 0, seconds: p.seconds, opponent: p.opponent })
  }
  function finish(summary: Summary) {
    if (summary.mode === 'Speed Run') tweak({ best: Math.max(p.best, summary.correct) })
    if (summary.mode === 'Bot Battle')
      tweak({ matches: p.matches + 1, wins: p.wins + Number(winner(summary) > 0) })
    setResult(summary)
    start(null)
    go('Results')
  }
  if (match)
    return <OnlineGame session={match} record={battleAttempt} close={() => setMatch(null)} />
  if (game)
    return <Game run={game} record={battleAttempt} close={() => start(null)} finish={finish} />
  const active: Tab =
    screen === 'Chart'
      ? 'Library'
      : screen === 'Ranks'
        ? 'Progress'
        : ['Leaders', 'Multiplayer', 'Results'].includes(screen)
          ? 'Battle'
          : (screen as Tab)
  const rankCard = (
    <button
      className="rank-card panel"
      aria-label={'Ranks, ' + rank.name + ', ' + mastered + ' words mastered'}
      onClick={() => go('Ranks')}
      style={{ '--rank': rank.color } as React.CSSProperties}
    >
      <small>
        YOUR RANK <ChevronRight size={14} />
      </small>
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
      <p>Spell a word, choose its meaning and spell it again at least a day later.</p>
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
        Your rank counts each mastered word once across both modes. There are 172 entries across six
        languages. Silver starts at 500.
      </p>
      <button className="primary" onClick={() => go('Progress')}>
        View progress
      </button>
    </>
  )
  const stats = (
    <div className="stats">
      <div className="panel">
        <strong>{p.best}</strong>
        <span>Speed Run best</span>
      </div>
      <div className="panel">
        <strong>
          {p.wins} / {p.matches}
        </strong>
        <span>Bot battles won</span>
      </div>
    </div>
  )
  function results(r: Summary) {
    const speed = r.mode === 'Speed Run'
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
        : 'Practice complete!'
    return (
      <div className="results">
        {win > 0 ? <Trophy size={54} color="#e8b94f" /> : <Target size={54} />}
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
          {op ? 'Rematch' : 'Play again'}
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
        {['Learn', 'Progress', 'Library', 'Chart'].includes(screen) && (
          <>
            <button
              className={
                'headerVitals' +
                (study.hasPlus ? ' plus' : study.shields.count === 0 ? ' empty' : '')
              }
              aria-label={
                study.hasPlus
                  ? `Unlimited shields, Streak ${study.streak} ${study.streak === 1 ? 'day' : 'days'}`
                  : `${study.shields.count} of 5 shields, Streak ${study.streak} ${study.streak === 1 ? 'day' : 'days'}`
              }
              onClick={() => overlay('Streak & Shields')}
            >
              <span className="vitalItem shield">
                {study.hasPlus ? <InfinityIcon size={16} /> : <Shield size={16} />}
                <b>{study.hasPlus ? 'Plus' : study.shields.count}</b>
              </span>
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
          </>
        )}
        <button
          className="orb"
          aria-label="Settings"
          onClick={() => {
            setSettingsSection('home')
            overlay('Settings')
          }}
        >
          <Settings size={21} />
        </button>
      </header>
      {screen === 'Learn' && (
        <ModeSwitch study={study} select={selectMode} levels={() => overlay('Journey levels')} />
      )}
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
        {screen === 'Multiplayer' && (
          <button className="back" onClick={() => navigate('Learn')}>
            <ChevronLeft size={17} />
            Learn
          </button>
        )}
        {screen === 'Learn' ? (
          <Lesson
            key={[study.pack.id, data.level, data.mode, session].join('-')}
            study={study}
            forced={forced}
            finish={() => {
              if (forced?.length === 1) navigate('Library')
              else force(forced?.slice(1) ?? null)
            }}
            difficulty={() => show('Difficulty')}
            openPlus={() => {
              setSettingsSection('plan')
              overlay('Settings')
            }}
            rechargeSignal={rechargeSignal}
          />
        ) : screen === 'Library' ? (
          <Library
            key={study.pack.id}
            study={study}
            chart={() => go('Chart')}
            practice={(i) => {
              patch({ mode: 'Flashcards' })
              force(Array.isArray(i) ? i : [i])
              go('Learn')
            }}
          />
        ) : screen === 'Chart' ? (
          <Chart
            study={study}
            practice={() => {
              study.patch({ mode: 'Flashcards' })
              navigate('Learn')
            }}
          />
        ) : screen === 'Progress' ? (
          <Stats
            study={study}
            rank={rankCard}
            stats={stats}
            account={account}
            preview={previewAuth}
            plan={previewPlan}
            openSettings={(section = 'home') => {
              setSettingsSection(section)
              overlay('Settings')
            }}
            openStreak={() => overlay('Streak & Shields')}
          />
        ) : screen === 'Leaders' ? (
          <Leaders
            play={() => {
              patch({ lang: 'en', mode: 'Journey' })
              navigate('Learn')
            }}
          />
        ) : screen === 'Battle' || multi ? (
          battle
        ) : screen === 'Ranks' ? (
          rankList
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
        <Sheet
          title={
            sheet === 'Settings'
              ? t(study.native, 'settingsTitle')
              : sheet === 'Streak & Shields'
                ? t(study.native, 'streakSheetTitle')
                : sheet === 'Journey levels'
                  ? t(study.native, 'levels')
                  : sheet === 'Language'
                    ? t(study.native, 'iWantToLearn')
                    : sheet
          }
          close={close}
        >
          {sheet === 'Journey levels' ? (
            <Path
              study={study}
              choose={(at) => {
                const completed = data.path[data.lang]?.completed || 0
                patch({ path: { ...data.path, [data.lang]: { at, completed } } })
                reset((n) => n + 1)
                close()
              }}
            />
          ) : sheet === 'Language' ? (
            <Dial
              study={study}
              action={screen === 'Chart' ? (name) => t(study.native, 'chartBtn', { lang: name }) : undefined}
              done={() => {
                close()
                if (screen !== 'Chart') navigate('Learn')
              }}
            />
          ) : sheet === 'Streak & Shields' ? (
            <StreakSheet
              study={study}
              onOpenPlus={() => {
                setSettingsSection('plan')
                overlay('Settings')
              }}
              onStartReview={() => {
                close()
                navigate('Learn')
                setRechargeSignal((n) => n + 1)
              }}
            />
          ) : (
            <SettingsPanel
              study={study}
              light={p.light}
              theme={(light) => tweak({ light })}
              account={account}
              preview={previewAuth}
              plan={previewPlan}
              onSelectPlan={setPreviewPlan}
              onClose={close}
              initialSection={settingsSection}
            />
          )}
        </Sheet>
      )}
      {(study.notice || study.blocked || temporary) && (
        <div className="snack" role="status">
          {study.notice || 'Storage blocked. Progress lasts for this session.'}
        </div>
      )}
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
