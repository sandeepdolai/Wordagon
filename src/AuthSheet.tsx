import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Cloud,
  LogOut,
  Mail,
  MailCheck,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react'

export type AuthMethod = 'google' | 'phone' | 'gmail'

export interface PreviewUser {
  method: AuthMethod
  name: string
  contact: string
  initials: string
}

type Step = 'welcome' | 'google-pick' | 'phone' | 'phone-otp' | 'gmail' | 'gmail-verify'

const countries = [
  { code: '+91', flag: '🇮🇳', label: 'India (+91)', sample: '98765 43210' },
  { code: '+1', flag: '🇺🇸', label: 'United States (+1)', sample: '415 555 0192' },
  { code: '+44', flag: '🇬🇧', label: 'United Kingdom (+44)', sample: '7700 900412' },
  { code: '+81', flag: '🇯🇵', label: 'Japan (+81)', sample: '90 1234 5678' },
  { code: '+49', flag: '🇩🇪', label: 'Germany (+49)', sample: '151 2345 6789' },
  { code: '+34', flag: '🇪🇸', label: 'Spain (+34)', sample: '612 345 678' },
  { code: '+33', flag: '🇫🇷', label: 'France (+33)', sample: '6 12 34 56 78' },
  { code: '+82', flag: '🇰🇷', label: 'South Korea (+82)', sample: '10 2345 6789' },
]

const googleAccounts = [
  { name: 'Riko Learner', email: 'riko.learner@gmail.com', initials: 'R' },
  { name: 'Study Demo', email: 'study.demo@gmail.com', initials: 'S' },
]

function GoogleMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.9-5H1.1v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.1 14.2A7.2 7.2 0 0 1 4.7 12c0-.8.1-1.5.4-2.2V6.7H1.1A12 12 0 0 0 0 12c0 1.9.5 3.8 1.1 5.3l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.1 15.2 0 12 0A12 12 0 0 0 1.1 6.7l4 3.1c1-2.9 3.7-5 6.9-5Z"
      />
    </svg>
  )
}

function GmailMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M2 6.5V18a2 2 0 0 0 2 2h2.5v-8.8L12 15.3l5.5-4.1V20H20a2 2 0 0 0 2-2V6.5L17.5 10 12 14.1 6.5 10 2 6.5Z" />
      <path fill="#4285F4" d="M2 6.5V18a2 2 0 0 0 2 2h2.5v-8.8L2 7.8Z" />
      <path fill="#34A853" d="M22 6.5V18a2 2 0 0 1-2 2h-2.5v-8.8L22 7.8Z" />
      <path fill="#FBBC05" d="M17.5 10V4.5a2 2 0 0 1 3.2-1.6A2 2 0 0 1 22 4.5v2L17.5 10Z" />
      <path fill="#C5221F" d="M6.5 10V4.5a2 2 0 0 0-3.2-1.6A2 2 0 0 0 2 4.5v2L6.5 10Z" />
    </svg>
  )
}

function OtpInputs({
  digits,
  onChange,
  label,
}: {
  digits: string[]
  onChange: (next: string[]) => void
  label: string
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([])

  function updateAt(index: number, raw: string) {
    const clean = raw.replace(/\D/g, '')
    if (!clean) {
      const next = [...digits]
      next[index] = ''
      onChange(next)
      return
    }
    const next = [...digits]
    const chars = clean.slice(0, 6 - index).split('')
    chars.forEach((ch, offset) => {
      next[index + offset] = ch
    })
    onChange(next)
    const target = Math.min(5, index + chars.length)
    refs.current[target]?.focus()
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      const next = [...digits]
      next[index - 1] = ''
      onChange(next)
      refs.current[index - 1]?.focus()
      e.preventDefault()
    } else if (e.key === 'ArrowLeft' && index > 0) {
      refs.current[index - 1]?.focus()
    } else if (e.key === 'ArrowRight' && index < 5) {
      refs.current[index + 1]?.focus()
    }
  }

  return (
    <div className="otpRow" role="group" aria-label={label}>
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={6}
          value={digit}
          aria-label={`Digit ${i + 1} of 6`}
          className={'otpBox' + (digit ? ' filled' : '')}
          onChange={(e) => updateAt(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  )
}

function formatDigits(raw: string) {
  const d = raw.replace(/\D/g, '').slice(0, 12)
  if (d.length <= 3) return d
  if (d.length <= 6) return d.slice(0, 3) + ' ' + d.slice(3)
  if (d.length <= 10) return d.slice(0, 5) + ' ' + d.slice(5)
  return d.slice(0, 4) + ' ' + d.slice(4, 8) + ' ' + d.slice(8)
}

function methodName(method: AuthMethod) {
  return method === 'google' ? 'Google' : method === 'phone' ? 'Phone SMS' : 'Gmail'
}

export function AuthSheet({
  user,
  onSignIn,
  onSignOut,
  onClose,
  onBack,
  embedded = false,
}: {
  user: PreviewUser | null
  onSignIn: (user: PreviewUser) => void
  onSignOut: () => void
  onClose?: () => void
  onBack?: () => void
  embedded?: boolean
}) {
  const [step, setStep] = useState<Step>('welcome')
  const [busy, setBusy] = useState(false)
  const [countryCode, setCountryCode] = useState('+91')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', ''])
  const [cooldown, setCooldown] = useState(0)
  const [syncedNotice, setSyncedNotice] = useState(false)

  useEffect(() => {
    if (cooldown <= 0) return
    const timer = window.setTimeout(() => setCooldown((c) => c - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [cooldown])

  function resetFlows() {
    setBusy(false)
    setEmailError('')
    setOtp(['', '', '', '', '', ''])
    setStep('welcome')
  }

  function runTransition(next: () => void) {
    setBusy(true)
    window.setTimeout(() => {
      setBusy(false)
      next()
    }, 320)
  }

  const phoneDigits = phone.replace(/\D/g, '')
  const otpCode = otp.join('')
  const activeCountry = countries.find((c) => c.code === countryCode) || countries[0]
  const trimmedEmail = email.trim()
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)

  if (user) {
    return (
      <section className={'authShell' + (embedded ? ' embedded' : '')} aria-label="Account profile">
        {onBack && (
          <div className="authNav">
            <button type="button" className="authBackBtn" onClick={onBack}>
              <ArrowLeft size={16} />
              Settings
            </button>
            <span className="authPreviewTag">UI Preview</span>
          </div>
        )}
        <div className="authSignedCard">
          <div className="authSignedTop">
            <span className={'authAvatar ' + user.method} aria-hidden="true">
              {user.initials}
            </span>
            <div className="authSignedMeta">
              <div className="authNameRow">
                <strong>{user.name}</strong>
                <span className="authMethodTag">{methodName(user.method)}</span>
              </div>
              <span className="authContact">{user.contact}</span>
              <small className="authSyncPill">
                <Check size={13} strokeWidth={2.6} />
                {syncedNotice ? 'Cloud preview refreshed' : 'UI preview · Ready to connect'}
              </small>
            </div>
          </div>

          <div className="authSignedActions">
            <button
              type="button"
              className="secondaryBtn"
              onClick={() => {
                setSyncedNotice(true)
                window.setTimeout(() => setSyncedNotice(false), 2000)
              }}
            >
              <Cloud size={16} />
              Preview sync
            </button>
            <button
              type="button"
              className="secondaryBtn"
              onClick={() => {
                onSignOut()
                resetFlows()
              }}
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </div>

        {!embedded && onClose && (
          <button type="button" className="ink authPrimary" onClick={onClose}>
            Done
          </button>
        )}
      </section>
    )
  }

  return (
    <section className={'authShell' + (embedded ? ' embedded' : '')} aria-label="Sign in options">
      {step === 'welcome' && (
        <div key="welcome" className="authView">
          {onBack && (
            <div className="authNav">
              <button type="button" className="authBackBtn" onClick={onBack}>
                <ArrowLeft size={16} />
                Settings
              </button>
              <span className="authPreviewTag">UI Preview</span>
            </div>
          )}
          <div className="authHero">
            {!embedded && !onBack && (
              <div className="authBrandMark" aria-hidden="true">
                <Sparkles size={22} />
              </div>
            )}
            <div className="authHeadline">
              <div className="authTitleRow">
                <strong>Save your progress</strong>
                {!onBack && <span className="authPreviewTag">UI Preview</span>}
              </div>
              <p>Keep your words, streaks, and mastered cards in sync across devices.</p>
            </div>
          </div>

          <div className="authStack">
            <button
              type="button"
              className="ink authBtn googlePrimary"
              disabled={busy}
              onClick={() => runTransition(() => setStep('google-pick'))}
            >
              <GoogleMark />
              <span>{busy ? 'Opening Google…' : 'Continue with Google'}</span>
            </button>

            <button
              type="button"
              className="authMethodBtn"
              disabled={busy}
              onClick={() => {
                setOtp(['', '', '', '', '', ''])
                setStep('phone')
              }}
            >
              <span className="authIconChip phone">
                <Smartphone size={18} />
              </span>
              <span className="authMethodLabel">Continue with Phone</span>
              <ChevronRight size={17} className="authChevron" />
            </button>

            <button
              type="button"
              className="authMethodBtn"
              disabled={busy}
              onClick={() => {
                setEmailError('')
                setOtp(['', '', '', '', '', ''])
                setStep('gmail')
              }}
            >
              <span className="authIconChip gmail">
                <GmailMark size={17} />
              </span>
              <span className="authMethodLabel">Continue with Gmail</span>
              <ChevronRight size={17} className="authChevron" />
            </button>
          </div>

          {!embedded && onClose && (
            <button type="button" className="authGuestBtn" onClick={onClose}>
              Continue as guest
            </button>
          )}
        </div>
      )}

      {step === 'google-pick' && (
        <div key="google-pick" className="authView">
          <div className="authNav">
            <button type="button" className="authBackBtn" onClick={() => setStep('welcome')}>
              <ArrowLeft size={16} />
              All options
            </button>
            <span className="authPreviewTag">UI Preview</span>
          </div>

          <div className="authStepHead">
            <span className="authStepBadge google">
              <GoogleMark size={20} />
            </span>
            <div>
              <strong>Choose a Google account</strong>
              <p>Select an account to preview sign-in with RikoWord.</p>
            </div>
          </div>

          <div className="authPickerList">
            {googleAccounts.map((acc) => (
              <button
                key={acc.email}
                type="button"
                className="authPickerRow"
                disabled={busy}
                onClick={() =>
                  runTransition(() => {
                    onSignIn({
                      method: 'google',
                      name: acc.name,
                      contact: acc.email,
                      initials: acc.initials,
                    })
                    resetFlows()
                  })
                }
              >
                <span className="authPickerAvatar">{acc.initials}</span>
                <span className="authPickerInfo">
                  <b>{acc.name}</b>
                  <small>{acc.email}</small>
                </span>
                <ChevronRight size={16} className="authChevron" />
              </button>
            ))}

            <button
              type="button"
              className="authPickerRow muted"
              disabled={busy}
              onClick={() => setStep('gmail')}
            >
              <span className="authPickerAvatar outline">
                <Mail size={16} />
              </span>
              <span className="authPickerInfo">
                <b>Use another Gmail address</b>
                <small>Enter email manually</small>
              </span>
              <ChevronRight size={16} className="authChevron" />
            </button>
          </div>
        </div>
      )}

      {step === 'phone' && (
        <div key="phone" className="authView">
          <div className="authNav">
            <button type="button" className="authBackBtn" onClick={() => setStep('welcome')}>
              <ArrowLeft size={16} />
              All options
            </button>
            <span className="authPreviewTag">SMS UI</span>
          </div>

          <div className="authStepHead">
            <span className="authStepBadge phone">
              <Smartphone size={20} />
            </span>
            <div>
              <strong>Enter your phone</strong>
              <p>We’ll text a 6-digit verification code.</p>
            </div>
          </div>

          <div className="authFieldBlock">
            <div className="authPhoneBox">
              <label className="countryWrap">
                <span aria-hidden="true">{activeCountry.flag}</span>
                <span>{activeCountry.code}</span>
                <select
                  aria-label="Country calling code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.label}
                    </option>
                  ))}
                </select>
              </label>
              <span className="phoneDivider" aria-hidden="true" />
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                aria-label="Phone number"
                placeholder={activeCountry.sample}
                value={phone}
                onChange={(e) => setPhone(formatDigits(e.target.value))}
              />
              {!phoneDigits && (
                <button
                  type="button"
                  className="authQuickChip"
                  onClick={() => setPhone(activeCountry.sample)}
                >
                  Sample
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            className="ink authPrimary"
            disabled={busy || phoneDigits.length < 7}
            onClick={() =>
              runTransition(() => {
                setOtp(['', '', '', '', '', ''])
                setCooldown(30)
                setStep('phone-otp')
              })
            }
          >
            {busy ? 'Sending SMS…' : 'Send code'}
          </button>
        </div>
      )}

      {step === 'phone-otp' && (
        <div key="phone-otp" className="authView">
          <div className="authNav">
            <button type="button" className="authBackBtn" onClick={() => setStep('phone')}>
              <ArrowLeft size={16} />
              Change number
            </button>
            <span className="authPreviewTag">OTP UI</span>
          </div>

          <div className="authStepHead">
            <span className="authStepBadge verify">
              <ShieldCheck size={20} />
            </span>
            <div>
              <strong>Enter 6-digit code</strong>
              <p>
                Sent to {countryCode} {phone || activeCountry.sample}
              </p>
            </div>
          </div>

          <OtpInputs digits={otp} onChange={setOtp} label="6-digit SMS code" />

          <div className="authHelperRow">
            <button
              type="button"
              className="authTextLink"
              onClick={() => setOtp(['1', '2', '3', '4', '5', '6'])}
            >
              Fill demo code
            </button>
            <button
              type="button"
              className="authTextLink"
              disabled={cooldown > 0}
              onClick={() => setCooldown(30)}
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
            </button>
          </div>

          <button
            type="button"
            className="ink authPrimary"
            disabled={busy || otpCode.length < 6}
            onClick={() =>
              runTransition(() => {
                const displayPhone = `${countryCode} ${phone || activeCountry.sample}`
                onSignIn({
                  method: 'phone',
                  name: 'Phone Learner',
                  contact: displayPhone,
                  initials: 'P',
                })
                resetFlows()
              })
            }
          >
            {busy ? 'Verifying…' : 'Verify & sign in'}
          </button>
        </div>
      )}

      {step === 'gmail' && (
        <div key="gmail" className="authView">
          <div className="authNav">
            <button type="button" className="authBackBtn" onClick={() => setStep('welcome')}>
              <ArrowLeft size={16} />
              All options
            </button>
            <span className="authPreviewTag">Gmail UI</span>
          </div>

          <div className="authStepHead">
            <span className="authStepBadge gmail">
              <GmailMark size={20} />
            </span>
            <div>
              <strong>Continue with Gmail</strong>
              <p>Sign in with your Gmail address — no password needed.</p>
            </div>
          </div>

          <div className="authFieldBlock">
            <div className="authInputBox">
              <Mail size={17} className="authInputIcon" />
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                aria-label="Gmail address"
                placeholder="you@gmail.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (emailError) setEmailError('')
                }}
              />
              {!email.includes('@') && (
                <button
                  type="button"
                  className="authQuickChip"
                  onClick={() =>
                    setEmail((cur) => (cur.trim() ? cur.trim() + '@gmail.com' : 'riko.learner@gmail.com'))
                  }
                >
                  @gmail.com
                </button>
              )}
            </div>
            {emailError && (
              <p role="alert" className="authFieldError">
                {emailError}
              </p>
            )}
          </div>

          <button
            type="button"
            className="ink authPrimary"
            disabled={busy || !trimmedEmail}
            onClick={() => {
              if (!emailValid) {
                setEmailError('Enter a valid email address like name@gmail.com.')
                return
              }
              runTransition(() => {
                setOtp(['', '', '', '', '', ''])
                setCooldown(30)
                setStep('gmail-verify')
              })
            }}
          >
            {busy ? 'Sending code…' : 'Continue'}
          </button>
        </div>
      )}

      {step === 'gmail-verify' && (
        <div key="gmail-verify" className="authView">
          <div className="authNav">
            <button type="button" className="authBackBtn" onClick={() => setStep('gmail')}>
              <ArrowLeft size={16} />
              Change email
            </button>
            <span className="authPreviewTag">Email OTP</span>
          </div>

          <div className="authStepHead">
            <span className="authStepBadge verify">
              <MailCheck size={20} />
            </span>
            <div>
              <strong>Check your Gmail</strong>
              <p>Enter the 6-digit code sent to {trimmedEmail}</p>
            </div>
          </div>

          <OtpInputs digits={otp} onChange={setOtp} label="6-digit Gmail code" />

          <div className="authHelperRow">
            <button
              type="button"
              className="authTextLink"
              onClick={() => setOtp(['4', '8', '2', '9', '1', '0'])}
            >
              Fill demo code
            </button>
            <button
              type="button"
              className="authTextLink"
              disabled={cooldown > 0}
              onClick={() => setCooldown(30)}
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend email'}
            </button>
          </div>

          <button
            type="button"
            className="ink authPrimary"
            disabled={busy || otpCode.length < 6}
            onClick={() =>
              runTransition(() => {
                const rawName = trimmedEmail.split('@')[0] || 'Learner'
                const niceName =
                  rawName.charAt(0).toUpperCase() + rawName.slice(1).replace(/[._-]+/g, ' ')
                onSignIn({
                  method: 'gmail',
                  name: niceName,
                  contact: trimmedEmail,
                  initials: niceName.slice(0, 1).toUpperCase(),
                })
                resetFlows()
              })
            }
          >
            {busy ? 'Signing in…' : 'Verify & sign in'}
          </button>
        </div>
      )}
    </section>
  )
}
