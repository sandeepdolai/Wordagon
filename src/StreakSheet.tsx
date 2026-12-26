import { Crown, Flame, Infinity as InfinityIcon, RotateCcw, Shield, ShieldAlert, Snowflake } from 'lucide-react'
import { maxShields, type Study } from './study'

function formatCountdown(ms: number) {
  const totalSec = Math.max(1, Math.ceil(ms / 1000))
  const mins = Math.floor(totalSec / 60)
  const secs = totalSec % 60
  return `${mins}m ${String(secs).padStart(2, '0')}s`
}

function recentWeek(days: number[]) {
  const dayMs = 86400000
  const d = new Date()
  const today = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / dayMs
  const labels = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
  return Array.from({ length: 7 }, (_, idx) => {
    const offset = 6 - idx
    const dayNum = today - offset
    const date = new Date(dayNum * dayMs)
    return {
      dayNum,
      label: labels[date.getUTCDay()],
      done: days.includes(dayNum),
      isToday: offset === 0,
    }
  })
}

export function StreakSheet({
  study,
  onOpenPlus,
  onStartReview,
}: {
  study: Study
  onOpenPlus: () => void
  onStartReview: () => void
}) {
  const { streak, practicedToday, protectedGap, shields, hasPlus, data } = study
  const week = recentWeek(data.days)

  return (
    <section className="streakShell" aria-label="Streak and shields">
      <div className="streakCard">
        <div className="streakTop">
          <span className={'streakFlameBadge' + (streak > 0 ? ' active' : '')} aria-hidden="true">
            <Flame size={24} />
          </span>
          <div className="streakMeta">
            <div className="streakTitleLine">
              <strong>
                {streak} day{streak === 1 ? '' : 's'}
              </strong>
              <span className={'streakStatusTag' + (practicedToday ? ' done' : protectedGap ? ' freeze' : '')}>
                {practicedToday
                  ? 'Practiced today'
                  : protectedGap
                    ? 'Saved by Freeze'
                    : 'Practice 1 word today'}
              </span>
            </div>
            <small>
              {hasPlus
                ? 'Auto Streak Freeze active — a missed day won’t break your streak.'
                : 'Daily practice keeps your streak alive. Plus adds automatic Streak Freeze.'}
            </small>
          </div>
        </div>

        <div className="weekStrip" role="list" aria-label="Last 7 days">
          {week.map((w) => (
            <div
              key={w.dayNum}
              role="listitem"
              className={'weekDot' + (w.done ? ' done' : '') + (w.isToday ? ' today' : '')}
            >
              <i>{w.done ? <Flame size={13} /> : null}</i>
              <span>{w.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="shieldCard">
        <div className="shieldTop">
          <div className="shieldHeading">
            <span className={'shieldBadge' + (hasPlus ? ' plus' : shields.count === 0 ? ' empty' : '')}>
              {hasPlus ? <InfinityIcon size={20} /> : shields.count === 0 ? <ShieldAlert size={20} /> : <Shield size={20} />}
            </span>
            <div>
              <strong>
                {hasPlus ? 'Unlimited Shields' : `${shields.count} / ${maxShields} Mistake Shields`}
              </strong>
              <small>
                {hasPlus
                  ? 'Mistakes never pause your session.'
                  : shields.count < maxShields
                    ? `Next free shield in ${formatCountdown(shields.nextInMs)}`
                    : 'Full · Missing a word costs 1 shield'}
              </small>
            </div>
          </div>
          {hasPlus && (
            <span className="settingsPlanPill active">
              <Snowflake size={12} /> Plus
            </span>
          )}
        </div>

        {!hasPlus && (
          <div className="shieldPips" aria-hidden="true">
            {Array.from({ length: maxShields }, (_, idx) => (
              <span key={idx} className={'shieldPip' + (idx < shields.count ? ' full' : '')}>
                <Shield size={16} />
              </span>
            ))}
          </div>
        )}

        <p className="shieldHint">
          All 6 languages, audio, and charts stay 100% free. If you run out of shields, review a learned word to earn +1 back or upgrade to Plus.
        </p>

        {!hasPlus && (
          <div className="shieldActions">
            {shields.count < maxShields && (
              <button type="button" className="secondaryBtn" onClick={onStartReview}>
                <RotateCcw size={15} />
                Review to earn +1
              </button>
            )}
            <button type="button" className="ink shieldPlusBtn" onClick={onOpenPlus}>
              <Crown size={16} />
              Get Unlimited Shields
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
