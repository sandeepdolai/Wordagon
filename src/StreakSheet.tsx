import { Crown, Flame, Infinity as InfinityIcon, RotateCcw, Shield, ShieldAlert, Snowflake } from 'lucide-react'
import { maxShields, type Study } from './study'
import { t } from './locales'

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
  const { streak, practicedToday, protectedGap, shields, hasPlus, data, native } = study
  const week = recentWeek(data.days)

  return (
    <section className="streakShell" aria-label={t(native, 'streakSheetTitle')}>
      <div className="streakCard">
        <div className="streakTop">
          <span className={'streakFlameBadge' + (streak > 0 ? ' active' : '')} aria-hidden="true">
            <Flame size={24} />
          </span>
          <div className="streakMeta">
            <div className="streakTitleLine">
              <strong>
                {streak} {streak === 1 ? t(native, 'daySingular') : t(native, 'dayPlural')}
              </strong>
              <span className={'streakStatusTag' + (practicedToday ? ' done' : protectedGap ? ' freeze' : '')}>
                {practicedToday
                  ? t(native, 'practicedToday')
                  : protectedGap
                    ? t(native, 'savedByFreeze')
                    : t(native, 'practiceOneToday')}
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
                {hasPlus
                  ? t(native, 'unlimitedShields')
                  : t(native, 'mistakeShieldsCount', { n: shields.count })}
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

        <p className="shieldHint">{t(native, 'outOfShieldsDesc')}</p>

        {!hasPlus && (
          <div className="shieldActions">
            {shields.count < maxShields && (
              <button type="button" className="secondaryBtn" onClick={onStartReview}>
                <RotateCcw size={15} />
                {t(native, 'reviewToEarn')}
              </button>
            )}
            <button type="button" className="ink shieldPlusBtn" onClick={onOpenPlus}>
              <Crown size={16} />
              {t(native, 'getUnlimited')}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
