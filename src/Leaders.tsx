import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  RefreshCw,
  Clock3,
  UsersRound,
  ChevronDown,
  ChartNoAxesColumn,
  Check,
} from 'lucide-react'
import { join, joined, leave, standings, type Board } from './league'
import './leaders.css'

function Cup() {
  return (
    <svg className="cup" viewBox="0 0 144 144" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" x2="1" y2="0.4">
          <stop stopColor="#ffb525" />
          <stop offset=".36" stopColor="#ffec95" />
          <stop offset=".68" stopColor="#ffc746" />
          <stop offset="1" stopColor="#e98a14" />
        </linearGradient>
      </defs>
      <path
        d="M47 39H18Q17 73 51 76M97 39H126Q127 73 93 76"
        stroke="#ed9e24"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <path d="M61 82H83L80 102Q79 109 96 111V118H48V111Q65 109 64 102Z" fill="url(#gold)" />
      <path d="M35 24H109L104 63Q101 91 72 96Q43 91 40 63Z" fill="url(#gold)" />
      <path d="M71 95Q44 91 40 63L35 26H71Z" fill="#fff7be" opacity=".22" />
      <rect
        x="30"
        y="20"
        width="84"
        height="10"
        rx="5"
        fill="url(#gold)"
        stroke="#ffe49c"
        strokeWidth="1.5"
      />
      <path d="M72 38L79 51L94 53L83 64L86 79L72 72L58 79L61 64L50 53L65 51Z" fill="#dc8516" />
      <path d="M72 40L78 52L92 54L82 64L84 76L72 70L60 76L62 64L52 54L66 52Z" fill="#fff5bb" />
      <rect x="42" y="115" width="60" height="11" rx="4" fill="url(#gold)" />
      <path
        d="M16 7Q17 17 26 18Q17 19 16 29Q15 19 6 18Q15 17 16 7M118 85Q119 96 131 97Q119 98 118 109Q117 98 105 97Q117 96 118 85"
        fill="#ffdb75"
      />
    </svg>
  )
}
function timeLeft(ms: number) {
  const minutes = Math.max(0, Math.ceil(ms / 60000))
  const h = Math.floor(minutes / 60)
  return h >= 24 ? Math.floor(h / 24) + 'd ' + (h % 24) + 'h' : h + 'h ' + (minutes % 60) + 'm'
}

export function Leaders({ play }: { play: () => void }) {
  const [previous, select] = useState(false)
  const [board, set] = useState<Board>()
  const [busy, loading] = useState(true)
  const [error, fail] = useState('')
  const [confirm, ask] = useState(false)
  const [refresh, bump] = useState(0)
  const [clock, tick] = useState(Date.now)
  const received = useRef(0)
  const reload = () => bump((n) => n + 1)
  const participating = joined()
  useEffect(() => {
    let live = true
    async function load() {
      loading(true)
      try {
        const data = await standings(previous)
        if (live) {
          received.current = Date.now()
          tick(Date.now())
          set(data)
          fail('')
        }
      } catch {
        if (live) fail('Couldn’t update standings. Check your connection and try again.')
      } finally {
        if (live) loading(false)
      }
    }
    void load()
    const update = () => {
      if (!document.hidden) reload()
    }
    const id = setInterval(update, 60000)
    window.addEventListener('online', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      live = false
      clearInterval(id)
      window.removeEventListener('online', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [previous, refresh])
  function enroll() {
    try {
      join()
      reload()
    } catch {
      fail('Allow storage in this browser to join.')
    }
  }
  async function remove() {
    loading(true)
    try {
      await leave()
      ask(false)
      set(undefined)
      reload()
    } catch {
      fail('Couldn’t remove your scores. Please try again.')
      loading(false)
    }
  }
  const range =
    board &&
    [board.start, board.end - 1]
      .map((t) =>
        new Date(t).toLocaleDateString('en-US', {
          timeZone: 'UTC',
          month: 'short',
          day: 'numeric',
        }),
      )
      .join(' – ')
  const mine = board?.mine
  const count = board?.size || 0
  return (
    <>
      <div className="leader-title">
        <h1>Leaderboard</h1>
        <button aria-label="Refresh standings" disabled={busy} onClick={reload}>
          <RefreshCw size={18} />
        </button>
      </div>
      <div className="week-options" role="group" aria-label="Week">
        {['This week', 'Last week'].map((title, i) => (
          <button
            key={title}
            aria-pressed={previous === !!i}
            onClick={() => {
              if (previous !== !!i) {
                set(undefined)
                ask(false)
                select(!!i)
                loading(true)
              }
            }}
          >
            {title}
          </button>
        ))}
      </div>
      {error && (
        <div className="network-error" role="alert">
          {error}
          <button onClick={reload}>Retry</button>
        </div>
      )}
      {busy && !board && <p role="status">Loading standings…</p>}
      {board && (
        <div className="standing-layout">
          <div className="league-side">
            <section className="league-card panel">
              <div className="league-hero">
                <Cup />
                <small>{previous ? 'LAST WEEK' : 'THIS WEEK'}</small>
                <h2>
                  {mine
                    ? '#' + mine.place
                    : previous
                      ? 'Unranked'
                      : participating
                        ? '0 XP'
                        : 'Weekly race'}
                </h2>
                <span className={participating && !mine && !previous ? 'league-name' : undefined}>
                  {mine
                    ? mine.xp.toLocaleString('en-US') + ' XP'
                    : previous
                      ? 'No score recorded'
                      : participating
                        ? board.alias
                        : '10 XP per word'}
                </span>
              </div>
              {mine && <p className="alias">{board.alias}</p>}
              <div className="reset-time">
                <Clock3 size={16} />
                {previous
                  ? range
                  : 'Ends in ' + timeLeft(board.end - board.now - (clock - received.current))}
              </div>
              {!previous && (
                <>
                  <p>
                    {participating
                      ? 'Earn 10 XP per first-try solve, once per word daily.'
                      : 'Only your generated name and weekly XP will be public.'}
                  </p>
                  <button
                    className="primary"
                    disabled={!participating && busy}
                    onClick={participating ? play : enroll}
                  >
                    {participating ? 'Play Journey' : 'Join leaderboard'}
                    <ArrowRight size={18} />
                  </button>
                </>
              )}
            </section>
            <details className="league-help">
              <summary>
                How it works <ChevronDown size={17} />
              </summary>
              <p>
                Get the missing letter right on your first guess for 10 XP. Each word counts once
                per day across English Journey, its Flashcards, Speed Run and Bot Battle.
              </p>
              <p>
                Other decks, multiplayer and meaning quizzes don’t count. Equal XP shares a place.
                The week resets Monday at 00:00 UTC. Your mastery rank stays with you.
              </p>
              <p>
                Scores start when you join. Use this browser to keep your player name. Connect
                before midnight UTC to sync today’s guesses.
              </p>
              {participating &&
                (confirm ? (
                  <div className="leave-confirm">
                    <p>
                      Remove your scores from both weeks? Your saved vocabulary stays on this
                      device.
                    </p>
                    <button onClick={remove} disabled={busy}>
                      Remove scores
                    </button>
                    <button onClick={() => ask(false)}>Cancel</button>
                  </div>
                ) : (
                  <button onClick={() => ask(true)}>Leave leaderboard</button>
                ))}
            </details>
          </div>
          <section className="standings panel" aria-label="Weekly standings" aria-busy={busy}>
            <div className="leader-title">
              <h2>{count > 50 ? 'Top 50' : 'Standings'}</h2>
              <small>
                <UsersRound size={15} /> {count} {count === 1 ? 'player' : 'players'}
              </small>
            </div>
            {count === 0 ? (
              <div className="league-empty">
                <ChartNoAxesColumn size={36} />
                <h2>{previous ? 'No scores last week' : 'The first spot is open'}</h2>
                <p>
                  {previous
                    ? 'Check this week’s standings to see the latest scores.'
                    : participating
                      ? 'Solve a word on your first try to take the lead.'
                      : 'Players appear here when they earn their first XP.'}
                </p>
              </div>
            ) : (
              <ol>
                {board.leaders.map((entry, i, rows) => {
                  const place = rows.findIndex((row) => row.xp === entry.xp) + 1
                  return (
                    <li key={i} className={entry.self ? 'is-you' : ''}>
                      <b className={'place place-' + place}>{place}</b>
                      <span
                        className="league-avatar"
                        style={
                          {
                            '--hue': parseInt(entry.alias.slice(-4), 16) % 360,
                          } as React.CSSProperties
                        }
                      >
                        {entry.alias
                          .split(' ')
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join('')}
                      </span>
                      <div>
                        <strong>{entry.alias}</strong>
                        {!!entry.self && (
                          <small>
                            <Check size={13} /> You
                          </small>
                        )}
                      </div>
                      <b>{entry.xp.toLocaleString('en-US')} XP</b>
                    </li>
                  )
                })}
              </ol>
            )}
          </section>
        </div>
      )}
    </>
  )
}
