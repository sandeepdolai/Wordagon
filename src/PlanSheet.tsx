import { useState } from 'react'
import { ArrowLeft, Check, Crown, RotateCcw, Sparkles } from 'lucide-react'
import { t } from './locales'

export type PlanTier = 'free' | 'monthly' | 'yearly'

type BillingCycle = 'monthly' | 'yearly'

const plusFeatures = [
  'Unlimited mistake shields (never pause at 0 / 5)',
  'Auto Streak Freeze — missed days stay protected',
  'Fearless Hard Mode & Speed Run practice',
  'Plus crown badge & cross-device sync preview',
]

const freeFeatures = [
  'All 6 languages (EN, ES, FR, JA, DE, KO) unlocked',
  '5 daily mistake shields + free review refills',
  'Character & sound charts + example voice audio',
]

export function planLabel(plan: PlanTier) {
  if (plan === 'monthly') return 'Plus · $4.99/mo'
  if (plan === 'yearly') return 'Plus · $39.99/yr'
  return 'Free plan'
}

export function PlanSheet({
  plan,
  onSelectPlan,
  onBack,
  native = 'en',
}: {
  plan: PlanTier
  onSelectPlan: (next: PlanTier) => void
  onBack?: () => void
  native?: string
}) {
  const [cycle, setCycle] = useState<BillingCycle>(plan === 'monthly' ? 'monthly' : 'yearly')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')

  function applyPlan(next: PlanTier, message: string) {
    setBusy(true)
    setNotice('')
    window.setTimeout(() => {
      setBusy(false)
      onSelectPlan(next)
      setNotice(message)
    }, 280)
  }

  const isSubscribed = plan !== 'free'

  return (
    <section className="planShell" aria-label={t(native, 'plusPlanTitle')}>
      {onBack && (
        <div className="authNav">
          <button type="button" className="authBackBtn" onClick={onBack}>
            <ArrowLeft size={16} />
            {t(native, 'settingsTitle')}
          </button>
          <span className="authPreviewTag">UI Preview</span>
        </div>
      )}

      <div className="planHero">
        <span className={'planHeroBadge' + (isSubscribed ? ' active' : '')} aria-hidden="true">
          <Crown size={22} />
        </span>
        <div className="planHeroCopy">
          <div className="authTitleRow">
            <strong>{t(native, 'plusPlanTitle')}</strong>
            {isSubscribed ? (
              <span className="planActivePill">Active preview</span>
            ) : (
              <span className="planTrialPill">{t(native, 'sevenDayTrial')}</span>
            )}
          </div>
          <p>
            {isSubscribed
              ? 'Unlimited shields and automatic Streak Freeze are active across all 6 languages.'
              : 'Every language, chart, and voice is free. Upgrade for unlimited shields and streak protection.'}
          </p>
        </div>
      </div>

      {isSubscribed ? (
        <div className="planStatusCard">
          <div className="planStatusRow">
            <div>
              <small>CURRENT PLAN</small>
              <strong>{plan === 'yearly' ? 'RikoWord Plus Yearly' : 'RikoWord Plus Monthly'}</strong>
              <span>
                {plan === 'yearly'
                  ? '$39.99 / year · 7-day trial preview'
                  : '$4.99 / month · Flexible billing'}
              </span>
            </div>
            <Sparkles size={20} className="planSparkle" />
          </div>
          <div className="planStatusActions">
            <button
              type="button"
              className="secondaryBtn"
              disabled={busy}
              onClick={() =>
                applyPlan(
                  plan === 'yearly' ? 'monthly' : 'yearly',
                  plan === 'yearly' ? 'Switched preview to Monthly ($4.99/mo).' : 'Switched preview to Yearly ($39.99/yr).',
                )
              }
            >
              {plan === 'yearly' ? t(native, 'monthly') : t(native, 'yearly')}
            </button>
            <button
              type="button"
              className="secondaryBtn"
              disabled={busy}
              onClick={() => applyPlan('free', 'Returned to Free plan preview.')}
            >
              Cancel preview
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="planCycleGroup" role="radiogroup" aria-label="Billing cycle">
            <button
              type="button"
              role="radio"
              aria-checked={cycle === 'monthly'}
              className={'planCycleCard' + (cycle === 'monthly' ? ' selected' : '')}
              onClick={() => setCycle('monthly')}
            >
              <div className="planCycleTop">
                <b>{t(native, 'monthly')}</b>
              </div>
              <strong>
                $4.99<small>/mo</small>
              </strong>
              <span>{t(native, 'cancelAnytime')}</span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={cycle === 'yearly'}
              className={'planCycleCard' + (cycle === 'yearly' ? ' selected' : '')}
              onClick={() => setCycle('yearly')}
            >
              <div className="planCycleTop">
                <b>{t(native, 'yearly')}</b>
                <span className="planSaveTag">{t(native, 'save33')}</span>
              </div>
              <strong>
                $39.99<small>/yr</small>
              </strong>
              <span>{t(native, 'sevenDayTrial')} · $3.33/mo</span>
            </button>
          </div>

          <button
            type="button"
            className="ink planUpgradeBtn"
            disabled={busy}
            onClick={() =>
              applyPlan(
                cycle,
                cycle === 'yearly'
                  ? '7-day free trial preview activated ($39.99/yr).'
                  : 'RikoWord Plus Monthly preview activated ($4.99/mo).',
              )
            }
          >
            {busy
              ? '…'
              : cycle === 'yearly'
                ? t(native, 'startTrialBtn')
                : t(native, 'continueMonthlyBtn')}
          </button>
        </>
      )}

      <div className="planCompare">
        <div className="planSection">
          <small>{t(native, 'includedInPlus')}</small>
          <ul>
            {plusFeatures.map((item) => (
              <li key={item}>
                <Check size={15} strokeWidth={2.6} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="planSection muted">
          <small>{t(native, 'alwaysFree')}</small>
          <ul>
            {freeFeatures.map((item) => (
              <li key={item}>
                <Check size={15} strokeWidth={2.4} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {notice && (
        <p role="status" className="planNotice">
          {notice}
        </p>
      )}

      <div className="planFooter">
        <button
          type="button"
          className="authTextLink planRestoreBtn"
          disabled={busy}
          onClick={() =>
            applyPlan(
              plan === 'free' ? 'yearly' : plan,
              'Restored preview subscription status.',
            )
          }
        >
          <RotateCcw size={13} />
          Restore purchase
        </button>
        <span>UI preview only · No payment connected</span>
      </div>
    </section>
  )
}
