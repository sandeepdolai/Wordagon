import { useRef, useState, useEffect, type ReactNode } from 'react'
import {
  AudioLines,
  Check,
  X,
  Sun,
  Moon,
  ChevronRight,
  Eye,
  EyeOff,
  Gamepad2,
  Volume2,
  Bookmark,
  Flame,
  Vibrate,
  BarChart3,
  Search,
  Bot,
  Users,
  Zap,
  ArrowRight,
  LogOut,
  RefreshCw,
  Crown,
  Shield,
  UserRound,
} from 'lucide-react'
import { packs, concepts, levels, charts } from './lessons'
import { dueReviews, position, token, type Study } from './study'
import { Artwork } from './Artwork'
import type { Account } from './cloud'
import { AuthSheet, type PreviewUser } from './AuthSheet'
import { PlanSheet, planLabel, type PlanTier } from './PlanSheet'
import { chartReading, conceptText, nativeOptions, nativePronunciation } from './locales'
import { getFluencyRoadmap } from './fluency'

export interface PreviewAuth {
  user: PreviewUser | null
  onSignIn: (user: PreviewUser) => void
  onSignOut: () => void
}

export function Sheet({
  title,
  close,
  children,
}: {
  title: string
  close: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const start = useRef(0)
  const [offset, pull] = useState(0)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="paper" style={{ transform: 'translateY(' + offset + 'px)' }}>
        <div
          className="handle"
          onPointerDown={(e) => {
            start.current = e.clientY
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              pull(Math.max(0, e.clientY - start.current))
          }}
          onPointerCancel={() => pull(0)}
          onPointerUp={() => (offset > 68 ? close() : pull(0))}
        >
          <i />
        </div>
        <div className="paperHead">
          <h2>{title}</h2>
          <button className="orb" onClick={close} aria-label="Close">
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
export function Reader({
  study,
  light,
  theme,
}: {
  study: Study
  light: boolean
  theme: (v: boolean) => void
}) {
  const { data, patch, voices, speak, pack, native } = study
  const voice = voices.filter((v) => v.lang.startsWith(pack.id))
  return (
    <>
      <div className="sample">
        <span lang={pack.id}>{pack.entries[0][2]}</span>
        <button
          aria-label="Preview voice"
          className="orb"
          onClick={() => speak(pack.entries[0][2])}
        >
          <AudioLines />
        </button>
      </div>
      {study.notice && <p role="status">{study.notice}</p>}
      <div className="preferences">
        <div className="prefLeft">
          <div className="themes">
            {[true, false].map((v) => (
              <button key={String(v)} aria-pressed={v === light} onClick={() => theme(v)}>
                {v ? <Sun size={19} /> : <Moon size={19} />}
                {v ? 'Light' : 'Dark'}
              </button>
            ))}
          </div>
          <button
            className="toggleVoice"
            role="switch"
            aria-checked={data.audio}
            onClick={() => patch({ audio: !data.audio })}
          >
            <Volume2 size={20} /> Auto-play <i />
          </button>
          <button
            role="switch"
            className="toggleVoice"
            aria-checked={data.feedback}
            onClick={() => patch({ feedback: !data.feedback })}
          >
            <Vibrate size={20} /> Sound & touch <i />
          </button>
          <label>
            First language
            <select
              aria-label="First language"
              value={native}
              onChange={(e) => patch({ native: e.target.value })}
            >
              {nativeOptions.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.name === n.englishName ? n.name : `${n.name} (${n.englishName})`}
                </option>
              ))}
            </select>
          </label>
          <label>
            Voice
            <select
              value={data.voice[pack.id] || ''}
              onChange={(e) => patch({ voice: { ...data.voice, [pack.id]: e.target.value } })}
            >
              <option value="">Device default</option>
              {voice.map((v) => (
                <option key={v.voiceURI} value={v.voiceURI}>
                  {v.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="vertical">
          Aa
          <input
            type="range"
            aria-label="Text size"
            min="85"
            max="135"
            step="5"
            value={data.size}
            onChange={(e) => patch({ size: +e.target.value })}
          />
          <span>{data.size}%</span>
        </label>
      </div>
    </>
  )
}
export function Dial({
  study,
  done,
  action = (name: string) => 'Learn ' + name,
}: {
  study: Study
  done: () => void
  action?: (englishName: string) => string
}) {
  const { pack, patch, native } = study
  const [pos, set] = useState(() => packs.indexOf(pack))
  const position = useRef(pos)
  const [target, aim] = useState(pos)
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  const anchor = useRef<{
    pos: number
    y: number
    last: number
    time: number
    speed: number
  } | null>(null)
  const [held, hold] = useState(false)
  const lastWheel = useRef(0)
  const moved = useRef(false)
  const size = packs.length
  const wrap = (v: number) => ((v % size) + size) % size
  const index = wrap(target)
  function paint(value: number) {
    position.current = value
    set(value)
  }
  // All options follow a single angular position. A second tap starts at the
  // displayed angle, even when the previous turn has not finished.
  function turn(to: number) {
    cancelAnimationFrame(frame.current)
    aim(to)
    const from = position.current
    const delta = to - from
    if (Math.abs(delta) < 0.001 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paint(to)
      return
    }
    let previous = performance.now()
    let elapsed = 0
    const duration = 360 + Math.min(3, Math.abs(delta)) * 48
    function tick(now: number) {
      // A delayed frame should not skip the visible part of the turn.
      elapsed += Math.min(34, Math.max(0, now - previous))
      previous = now
      const t = elapsed / duration
      if (t >= 1) {
        paint(to)
        return
      }
      // Damped response with zero initial velocity and a small settling motion.
      const remaining = Math.exp(-7.6 * t) * (Math.cos(5.3 * t) + (7.6 / 5.3) * Math.sin(5.3 * t))
      paint(to - delta * remaining)
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }
  const select = () => {
    patch({ lang: packs[index].id })
    done()
  }
  return (
    <>
      <div className="nativeBar">
        <label className="nativePill">
          <span>I speak</span>
          <select
            aria-label="First language"
            value={native}
            onChange={(e) => patch({ native: e.target.value })}
          >
            {nativeOptions.map((n) => (
              <option key={n.id} value={n.id}>
                {n.name}
              </option>
            ))}
          </select>
        </label>
        <small className="nativeBarHint">I want to learn</small>
      </div>
      <div
        className={'dial' + (held ? ' held' : '')}
        role="listbox"
        aria-label="Learning language"
        tabIndex={0}
        aria-activedescendant={packs[index].id}
        onWheel={(e) => {
          if (Math.abs(e.deltaY) > 4 && e.timeStamp - lastWheel.current > 215) {
            turn(target + Math.sign(e.deltaY))
            lastWheel.current = e.timeStamp
          }
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') select()
          if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
            e.preventDefault()
            turn(target + (e.key === 'ArrowDown' ? 1 : -1))
          }
        }}
        onPointerDown={(e) => {
          e.currentTarget.focus({ preventScroll: true })
          anchor.current = { y: e.clientY, pos, last: e.clientY, time: e.timeStamp, speed: 0 }
          moved.current = false
          hold(true)
        }}
        onPointerMove={(e) => {
          const a = anchor.current
          if (!a) return
          if (Math.abs(e.clientY - a.y) > 5) {
            if (!moved.current) {
              cancelAnimationFrame(frame.current)
              a.pos = position.current
            }
            moved.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
          }
          if (!moved.current) return
          a.speed = (a.last - e.clientY) / Math.max(8, e.timeStamp - a.time)
          a.time = e.timeStamp
          a.last = e.clientY
          const value = a.pos + (a.y - e.clientY) / (e.currentTarget.clientHeight / 7.4)
          paint(value)
          aim(Math.round(value))
        }}
        onPointerUp={(e) => {
          const a = anchor.current
          anchor.current = null
          hold(false)
          if (a && moved.current)
            turn(
              Math.round(
                position.current +
                  Math.max(-1, Math.min(1, (e.timeStamp - a.time < 85 ? a.speed : 0) * 0.75)),
              ),
            )
        }}
        onPointerCancel={() => {
          anchor.current = null
          hold(false)
          turn(Math.round(position.current))
        }}
      >
        <div className="arc" />
        <i />
        {packs.map((p, i) => {
          // Recycle each option only at the faded edge of the visible arc.
          const edge = (size + 1) / 2
          const d = wrap(i - pos + edge) - edge
          const distance = Math.abs(d)
          const fade = Math.max(0, Math.min(1, (size / 2 - Math.abs(d + 0.5)) * 2))
          const focus = Math.max(0, 1 - distance)
          return (
            <div
              role="option"
              id={p.id}
              aria-selected={index === i}
              aria-label={p.name === p.englishName ? p.name : p.name + ', ' + p.englishName}
              key={p.id}
              onClick={(event) => {
                if (!moved.current || event.detail === 0) turn(Math.round(pos + d))
              }}
              style={
                {
                  transform: `translateY(-50%) rotate(${-d * 5.8}deg)`,
                  opacity: fade * Math.max(0.24, 1 - distance * 0.29),
                  pointerEvents: fade < 0.12 ? 'none' : undefined,
                  '--focus': focus,
                  '--ink': p.color,
                } as React.CSSProperties
              }
            >
              <span lang={p.id}>{p.name}</span>
              <b>{p.glyph}</b>
            </div>
          )
        })}
      </div>
      <button className="ink learnLanguage" onClick={select}>
        <span key={packs[index].id}>{action(packs[index].englishName)}</span>
        <ArrowRight size={18} />
      </button>
    </>
  )
}
export function Chart({ study, practice }: { study: Study; practice: () => void }) {
  const { data, pack, patch, speak, native } = study
  const [tabsByLang, setTabsByLang] = useState<Record<string, number>>({})
  const tabs = charts[pack.id]
  const activeTab = pack.id === 'ja' ? Number(data.katakana) : tabsByLang[pack.id] || 0
  const [, cells] = tabs[activeTab]
  return (
    <div className="chart">
      <div className="characters" lang={pack.id}>
        {cells.map((cell, i) => {
          if (!cell) return <span key={i} />
          const [char, reading, say] = cell
          const shown = chartReading(native, pack.id, activeTab, i, reading)
          return (
            <button
              key={char + i}
              className={char.length > 1 ? 'wide' : undefined}
              onClick={() => speak(say || char, pack.id)}
            >
              {char}
              <small style={{ visibility: data.readings ? 'visible' : 'hidden' }}>{shown}</small>
            </button>
          )
        })}
      </div>
      <div className="chartTools">
        <button className="orb" aria-label={'Practice ' + pack.englishName} onClick={practice}>
          <Gamepad2 size={21} />
        </button>
        <div className="segments">
          {tabs.map(([name], i) => (
            <button
              key={name}
              aria-pressed={activeTab === i}
              onClick={() =>
                pack.id === 'ja'
                  ? patch({ katakana: !!i })
                  : setTabsByLang((prev) => ({ ...prev, [pack.id]: i }))
              }
            >
              {name}
            </button>
          ))}
        </div>
        <button
          className="orb"
          aria-label={data.readings ? 'Hide readings' : 'Show readings'}
          onClick={() => patch({ readings: !data.readings })}
        >
          {data.readings ? <Eye size={20} /> : <EyeOff size={20} />}
        </button>
      </div>
    </div>
  )
}
export function Library({
  study,
  practice,
  chart,
}: {
  study: Study
  practice: (i: number | number[]) => void
  chart: () => void
}) {
  const { pack, data, star, speak, native } = study
  const [filter, select] = useState(0)
  const [active, open] = useState<number | null>(null)
  const due = dueReviews(data)
  const [query, search] = useState('')
  const entries = pack.entries
    .map((_, i) => i)
    .filter(
      (i) =>
        !filter ||
        (filter === 3
          ? due.includes(i)
          : filter === 1
            ? data.stars.includes(token(pack.id, i))
            : data.history[token(pack.id, i)]),
    )
    .filter((i) => {
      const loc = conceptText(native, i)
      const pronounce = nativePronunciation(native, pack.id, i)
      return [pack.entries[i][0], pack.entries[i][1], loc.word, loc.clue, pronounce].some((text) =>
        text.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
      )
    })
  return (
    <>
      <h1>Library</h1>
      <button className="menuRow" onClick={chart}>
        <b lang={pack.id} style={{ color: pack.color }}>
          {pack.glyph}
        </b>{' '}
        {pack.id === 'ja' ? 'Kana chart' : pack.englishName + ' chart'} <ChevronRight />
      </button>
      <label className="searchWords">
        <Search size={19} />
        <input
          type="search"
          placeholder={'Search ' + pack.name + ' words'}
          aria-label="Search words"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      <div className="segments">
        {['All', 'Saved', 'Practiced', 'Review'].map((v, i) => (
          <button key={v} aria-pressed={filter === i} onClick={() => select(i)}>
            {v}
          </button>
        ))}
      </div>
      {!entries.length && (
        <p>
          {query
            ? 'No matching words.'
            : filter === 3
              ? 'No reviews due. Keep practicing in Learn.'
              : filter === 1
                ? 'Tap the bookmark on a card to save it here.'
                : 'Your answered words will appear here.'}
        </p>
      )}
      {filter === 3 && entries.length > 0 && (
        <button className="ink" onClick={() => practice(entries)}>
          Start review · {entries.length}
          <ArrowRight size={17} />
        </button>
      )}
      <div className="inventory">
        {entries.map((i) => {
          const [word, reading, example] = pack.entries[i]
          const loc = conceptText(native, i)
          const pronounce = nativePronunciation(native, pack.id, i)
          const saved = data.stars.includes(token(pack.id, i))
          return (
            <div key={i}>
              <div className="wordLine">
                <button aria-expanded={active === i} onClick={() => open(active === i ? null : i)}>
                  <span className="thumb">
                    <Artwork scene={concepts[i][0]} />
                  </span>
                  <span lang={pack.id}>
                    {word}
                    {pack.id !== native ? (
                      <small className="wordSub">
                        <span>{loc.word}</span>
                        {pronounce && (
                          <span className="pronounceTag" lang={native}>
                            {pronounce}
                          </span>
                        )}
                      </small>
                    ) : (
                      <small>{reading}</small>
                    )}
                  </span>
                </button>
                <button className="orb" onClick={() => speak(word)} aria-label={'Hear ' + word}>
                  <Volume2 size={19} />
                </button>
                <button
                  className="orb"
                  aria-label={'Save ' + word}
                  aria-pressed={saved}
                  onClick={() => star(i)}
                >
                  <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>
              {active === i && (
                <div className="detail">
                  <p>{loc.clue}</p>
                  {pack.id !== native && (
                    <small>{pronounce ? `${pronounce} · ${reading}` : reading}</small>
                  )}
                  <div className="detailExample">
                    <div>
                      <span lang={pack.id}>{example}</span>
                      {pack.id !== native && <small>{loc.example}</small>}
                    </div>
                    <button
                      type="button"
                      className="orb"
                      aria-label={'Hear example: ' + example}
                      onClick={() => speak(example)}
                    >
                      <Volume2 size={19} />
                    </button>
                  </div>
                  <button className="ink" onClick={() => practice(i)}>
                    Practice <ArrowRight size={17} />
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}
export function AccountPanel({
  account,
  preview,
  onClose,
  onBack,
  embedded = false,
}: {
  account: Account
  preview?: PreviewAuth
  onClose?: () => void
  onBack?: () => void
  embedded?: boolean
}) {
  const [localPreview, setLocalPreview] = useState<PreviewUser | null>(null)
  const { user, busy, syncState, authError, signOut, syncNow } = account
  const initial = (user?.displayName || user?.email || 'R').slice(0, 1).toUpperCase()
  const activePreview = preview ? preview.user : localPreview
  const handlePreviewSignIn = preview ? preview.onSignIn : setLocalPreview
  const handlePreviewSignOut = preview ? preview.onSignOut : () => setLocalPreview(null)

  if (!user) {
    return (
      <AuthSheet
        user={activePreview}
        onSignIn={handlePreviewSignIn}
        onSignOut={handlePreviewSignOut}
        onClose={onClose}
        onBack={onBack}
        embedded={embedded}
      />
    )
  }

  return (
    <section className="accountCard" aria-label="Account and cloud sync">
      {onBack && (
        <div className="authNav">
          <button type="button" className="authBackBtn" onClick={onBack}>
            <ChevronRight size={16} className="flipLeft" />
            Settings
          </button>
          <span className="authPreviewTag">Connected</span>
        </div>
      )}
      <>
        <div className="accountRow">
          {user.photoURL ? (
            <img
              className="accountAvatar"
              src={user.photoURL}
              alt=""
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="accountAvatar fallback" aria-hidden="true">
              {initial}
            </span>
          )}
          <div className="accountInfo">
            <strong>{user.displayName || 'RikoWord Learner'}</strong>
            <span>{user.email || 'Signed in with Google'}</span>
            <small className={'syncTag ' + syncState}>
              {syncState === 'syncing'
                ? 'Syncing progress…'
                : syncState === 'error'
                  ? 'Sync paused'
                  : 'Synced across devices'}
            </small>
          </div>
        </div>
        <div className="accountActions">
          <button
            type="button"
            className="secondaryBtn"
            disabled={busy || syncState === 'syncing'}
            onClick={() => void syncNow()}
          >
            <RefreshCw size={16} />
            Sync now
          </button>
          <button
            type="button"
            className="secondaryBtn"
            disabled={busy}
            onClick={() => void signOut()}
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </>
      {authError && (
        <p role="alert" className="authAlert">
          {authError}
        </p>
      )}
    </section>
  )
}
export type SettingsSection = 'home' | 'account' | 'plan'
export function SettingsPanel({
  study,
  light,
  theme,
  account,
  preview,
  plan,
  onSelectPlan,
  onClose,
  initialSection = 'home',
}: {
  study: Study
  light: boolean
  theme: (v: boolean) => void
  account: Account
  preview: PreviewAuth
  plan: PlanTier
  onSelectPlan: (next: PlanTier) => void
  onClose: () => void
  initialSection?: SettingsSection
}) {
  const [section, setSection] = useState<SettingsSection>(initialSection)
  const liveUser = account.user
  const pUser = preview.user

  if (section === 'account') {
    return (
      <AccountPanel
        account={account}
        preview={preview}
        onClose={onClose}
        onBack={() => setSection('home')}
      />
    )
  }

  if (section === 'plan') {
    return <PlanSheet plan={plan} onSelectPlan={onSelectPlan} onBack={() => setSection('home')} />
  }

  const displayName = liveUser
    ? liveUser.displayName || 'RikoWord Learner'
    : pUser
      ? pUser.name
      : 'Sign in to RikoWord'
  const displaySub = liveUser
    ? liveUser.email || 'Signed in with Google'
    : pUser
      ? `${pUser.contact} · Preview`
      : 'Google, Phone, or Gmail'
  const avatarInitial = liveUser
    ? (liveUser.displayName || liveUser.email || 'R').slice(0, 1).toUpperCase()
    : pUser?.initials

  return (
    <div className="settingsSheetBody">
      <div className="settingsGroup" role="group" aria-label="Account and subscription">
        <button type="button" className="settingsRow" onClick={() => setSection('account')}>
          {liveUser?.photoURL ? (
            <img
              className="settingsAvatar"
              src={liveUser.photoURL}
              alt=""
              referrerPolicy="no-referrer"
            />
          ) : avatarInitial ? (
            <span className={'settingsAvatar initial ' + (pUser?.method || 'google')} aria-hidden="true">
              {avatarInitial}
            </span>
          ) : (
            <span className="settingsAvatar placeholder" aria-hidden="true">
              <UserRound size={19} />
            </span>
          )}
          <span className="settingsRowText">
            <strong>{displayName}</strong>
            <small>{displaySub}</small>
          </span>
          <span className="settingsRowMeta">
            {(liveUser || pUser) && <span className="settingsSignedDot" aria-hidden="true" />}
            <ChevronRight size={17} />
          </span>
        </button>

        <button type="button" className="settingsRow" onClick={() => setSection('plan')}>
          <span
            className={'settingsAvatar planIcon' + (plan !== 'free' ? ' active' : '')}
            aria-hidden="true"
          >
            <Crown size={18} />
          </span>
          <span className="settingsRowText">
            <strong>RikoWord Plus</strong>
            <small>
              {plan === 'free'
                ? 'Free plan · $4.99/mo or $39.99/yr (7-day trial)'
                : planLabel(plan)}
            </small>
          </span>
          <span className="settingsRowMeta">
            <span className={'settingsPlanPill' + (plan !== 'free' ? ' active' : '')}>
              {plan === 'free' ? 'Free' : 'Plus'}
            </span>
            <ChevronRight size={17} />
          </span>
        </button>
      </div>

      <div className="settingsReaderWrap">
        <small className="settingsSectionLabel">LEARNING & DISPLAY</small>
        <Reader study={study} light={light} theme={theme} />
      </div>
    </div>
  )
}
export function Stats({
  study,
  rank,
  stats,
  account,
  preview,
  plan,
  openSettings,
  openStreak,
}: {
  study: Study
  rank: ReactNode
  stats: ReactNode
  account: Account
  preview: PreviewAuth
  plan: PlanTier
  openSettings: (section?: SettingsSection) => void
  openStreak: () => void
}) {
  const { streak, shields, hasPlus, data, pack } = study
  const path = position(data)
  const entries = pack.entries.map((_, i) => data.history[token(pack.id, i)]).filter(Boolean)
  const practicedCount = entries.length
  const roadmap = getFluencyRoadmap(pack.id)
  const userName = account.user?.displayName || preview.user?.name
  const userSub = account.user?.email || preview.user?.contact
  return (
    <>
      <h1>Progress</h1>
      <div className="progressCards">
        {rank}
        <button type="button" className="readout readoutBtn" onClick={openStreak}>
          <Flame size={31} color="#F2B90C" />
          <strong>
            {streak} day{streak === 1 ? '' : 's'}
          </strong>
          <span>Practice streak</span>
          <small className={'readoutShield' + (hasPlus ? ' plus' : shields.count === 0 ? ' empty' : '')}>
            <Shield size={12} />
            {hasPlus ? 'Unlimited' : `${shields.count}/5 shields`}
          </small>
        </button>
      </div>
      <div className="summary">
        <h2>{pack.name}</h2>
        {['Practiced', 'Spelled', 'Meaning understood', 'Mastered'].map((v, i) => {
          const n = entries.filter((r) => r.stage >= i).length
          return (
            <div key={v}>
              {v}
              <b>
                {n} / {pack.entries.length}
              </b>
              <progress max={pack.entries.length} value={n} />
            </div>
          )
        })}
        <div>
          Journey{' '}
          <b>
            {path.completed} / {path.length}
          </b>
          <progress max={path.length} value={path.completed} />
        </div>
        <p>
          Spell a word, choose its meaning, then spell it again at least a day later to master it.
        </p>
      </div>
      <div className="fluencyCard">
        <div className="fluencyHead">
          <h2>Fluency roadmap</h2>
          <span className="fluencyBadge">Foundation · {pack.entries.length} words</span>
        </div>
        {roadmap.tiers.map((t) => (
          <div key={t.tier} className="fluencyTier">
            <div className="fluencyTierTop">
              <div>
                <span className="fluencyTierPill">Tier {t.tier}</span>
                <strong>{t.title}</strong>
              </div>
              <b>
                {practicedCount} / {t.targetWords.toLocaleString()}
              </b>
            </div>
            <div className="fluencyTierMeta">
              <span>{t.rangeLabel}</span>
              {t.note && <small>{t.note}</small>}
            </div>
            <progress max={t.targetWords} value={practicedCount} />
          </div>
        ))}
      </div>
      {stats}
      <button type="button" className="settingsShortcut" onClick={() => openSettings('home')}>
        <span className="settingsAvatar placeholder" aria-hidden="true">
          {userName ? (
            <span className="shortcutInitial">{userName.slice(0, 1).toUpperCase()}</span>
          ) : (
            <UserRound size={18} />
          )}
        </span>
        <span className="settingsRowText">
          <strong>{userName || 'Account & RikoWord Plus'}</strong>
          <small>
            {userSub ? `${userSub} · ${planLabel(plan)}` : `${planLabel(plan)} · Manage in Settings`}
          </small>
        </span>
        <span className="settingsRowMeta">
          <span className={'settingsPlanPill' + (plan !== 'free' ? ' active' : '')}>
            {plan === 'free' ? 'Settings' : 'Plus'}
          </span>
          <ChevronRight size={17} />
        </span>
      </button>
    </>
  )
}
const paths = [
  'M3 4.5Q8 3 12 6Q16 3 21 4.5V20Q16 18 12 21Q8 18 3 20ZM12 6V21',
  'M4 4V20M8 4V20M12 6V20M16 4L21 19',
  'M4 3L8 4L20 16L16 20L4 8ZM15 21L21 15M18 18L21 21M4 16L8 12M12 8L16 4L20 3L19 8L16 11M8 16L5 19M3 15L9 21M6 18L3 21',
  'M4 20V14M12 20V4M20 20V9',
]
const tabs = ['Learn', 'Library', 'Battle', 'Progress'] as const
export type Tab = (typeof tabs)[number]
export function Dock({
  tab,
  menu,
  show,
  navigate,
  study,
  speed,
}: {
  tab: Tab
  menu: string
  show: (s: string) => void
  navigate: (v: Tab | 'Multiplayer' | 'Leaders') => void
  study: Study
  speed: () => void
}) {
  const open = !!menu
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const old = document.activeElement as HTMLElement
    ref.current?.querySelector('button')?.focus({ preventScroll: true })
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') show('')
      if (e.key === 'Tab') {
        const buttons = ref.current?.querySelectorAll<HTMLButtonElement>(
          'button:not([tabindex="-1"])',
        )
        if (!buttons) return
        const start = buttons[0],
          end = buttons[buttons.length - 1]
        if (e.shiftKey && document.activeElement === start) {
          e.preventDefault()
          end.focus()
        }
        if (!e.shiftKey && document.activeElement === end) {
          e.preventDefault()
          start.focus()
        }
      }
    }
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      old?.focus({ preventScroll: true })
    }
  }, [open])
  return (
    <>
      {open && <div className="scrim" onClick={() => show('')} />}
      <div
        className={'dock' + (open ? ' dockOpen' : '')}
        role={open ? 'dialog' : undefined}
        aria-modal={open || undefined}
        aria-label={open ? menu : undefined}
        ref={ref}
      >
        {open && (
          <section className="popMenu" aria-label={menu}>
            {menu === 'Difficulty' ? (
              levels.map((l, i) => (
                <button
                  key={l}
                  onClick={() => {
                    study.patch({ level: i })
                    show('')
                  }}
                >
                  <i style={{ background: ['#3CC76A', '#F2B90C', '#F0443A'][i] }} />
                  {l}
                  <small>{['1 gap', '2–3 gaps', 'Most letters'][i]}</small>
                  {study.data.level === i && <Check size={17} />}
                </button>
              ))
            ) : (
              <>
                <button onClick={() => navigate('Battle')}>
                  <Bot /> Bot battle
                </button>
                <button onClick={() => navigate('Multiplayer')}>
                  <Users /> Multiplayer
                </button>
                <button
                  onClick={() => {
                    show('')
                    speed()
                  }}
                >
                  <Zap /> Speed run
                </button>
                <button onClick={() => navigate('Leaders')}>
                  <BarChart3 /> Weekly leaderboard
                </button>
              </>
            )}
          </section>
        )}
        <nav aria-label="Main" aria-hidden={open}>
          {tabs.map((label, i) => (
            <button
              key={label}
              aria-current={tab === label ? 'page' : undefined}
              onClick={() => (label === 'Battle' ? show('Battle') : navigate(label))}
              tabIndex={open ? -1 : 0}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                stroke="currentColor"
              >
                <path d={paths[i]} />
              </svg>
              {label}
            </button>
          ))}
        </nav>
        {open && (
          <>
            <strong>{menu}</strong>
            <button className="orb" aria-label="Close menu" onClick={() => show('')}>
              <X size={19} />
            </button>
          </>
        )}
      </div>
    </>
  )
}
