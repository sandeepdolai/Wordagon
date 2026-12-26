import { Check, LockKeyhole, Layers, Route, ChevronDown } from 'lucide-react'
import { position, type Study } from './study'
import { Artwork } from './Artwork'
import { concepts } from './lessons'
import { chapterName, t } from './locales'

export function ModeSwitch({
  study,
  select,
  levels,
}: {
  study: Study
  select: (v: Study['data']['mode']) => void
  levels: () => void
}) {
  const { mode } = study.data
  const { native } = study

  return (
    <div className="modeLine">
      <div className="switcher" role="group" aria-label="Learning mode">
        <i className={mode === 'Journey' ? 'right' : ''} />
        <button aria-pressed={mode === 'Flashcards'} onClick={() => select('Flashcards')}>
          <Layers size={16} />
          {t(native, 'flashcards')}
        </button>
        <button aria-pressed={mode === 'Journey'} onClick={() => select('Journey')}>
          <Route size={16} />
          {t(native, 'journey')}
        </button>
      </div>
      <button
        className="mapButton"
        disabled={mode !== 'Journey'}
        aria-hidden={mode !== 'Journey'}
        onClick={levels}
        aria-label="Journey levels"
      >
        {t(native, 'levels')}
        <ChevronDown size={15} />
      </button>
    </div>
  )
}
export function Path({ study, choose }: { study: Study; choose: (position: number) => void }) {
  const { lang } = study.data
  const { native } = study
  const { completed, at, levels, size, start } = position(study.data)
  return (
    <div className="routeList">
      {Array.from({ length: levels }, (_, n) => {
        const offset = n * size
        const locked = completed < offset
        const finished = completed >= offset + size
        const here = at >= offset && at < offset + size
        return (
          <button
            key={n}
            disabled={locked}
            aria-current={here ? 'step' : undefined}
            onClick={() => choose(here ? at : !finished && !locked ? completed : offset)}
          >
            <span className="thumb">
              <Artwork scene={concepts[start + offset][0]} />
            </span>
            <span>
              {t(native, 'levelWord')} {n + 1}
              <small>
                {lang === 'en' ? chapterName(native, n) : n === 0 ? t(native, 'everydayWords') : t(native, 'aroundUs')}
              </small>
            </span>
            {locked ? (
              <LockKeyhole size={17} />
            ) : here ? (
              <b>{offset === at ? t(native, 'startWord') : t(native, 'resumeWord')}</b>
            ) : finished ? (
              <Check size={19} />
            ) : (
              <b>{t(native, 'startWord')}</b>
            )}
          </button>
        )
      })}
    </div>
  )
}
