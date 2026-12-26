import { Check, LockKeyhole, Layers, Route, ChevronDown } from 'lucide-react'
import { position, type Study } from './study'
import { chapters } from './journey'
import { Artwork } from './Artwork'
import { concepts } from './lessons'
import { getFluencyRoadmap } from './fluency'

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

  return (
    <div className="modeLine">
      <div className="switcher" role="group" aria-label="Learning mode">
        <i className={mode === 'Journey' ? 'right' : ''} />
        <button aria-pressed={mode === 'Flashcards'} onClick={() => select('Flashcards')}>
          <Layers size={16} />
          Flashcards
        </button>
        <button aria-pressed={mode === 'Journey'} onClick={() => select('Journey')}>
          <Route size={16} />
          Journey
        </button>
      </div>
      <button
        className="mapButton"
        disabled={mode !== 'Journey'}
        aria-hidden={mode !== 'Journey'}
        onClick={levels}
        aria-label="Journey levels"
      >
        Levels
        <ChevronDown size={15} />
      </button>
    </div>
  )
}
export function Path({ study, choose }: { study: Study; choose: (position: number) => void }) {
  const { completed, at, levels, size, start } = position(study.data)
  const roadmap = getFluencyRoadmap(study.pack.id)
  return (
    <>
      <div className="fluencyPathNote">
        <strong>Foundation · {study.pack.entries.length} words</strong>
        <span>
          Tier 1 goal: {roadmap.tiers[0].rangeLabel}
          {roadmap.tiers[0].note ? ` (${roadmap.tiers[0].note})` : ''}
        </span>
      </div>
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
                Level {n + 1}
                <small>{chapters[n]}</small>
              </span>
              {locked ? (
                <LockKeyhole size={17} />
              ) : here ? (
                <b>{offset === at ? 'Start' : 'Resume'}</b>
              ) : finished ? (
                <Check size={19} />
              ) : (
                <b>Start</b>
              )}
            </button>
          )
        })}
      </div>
    </>
  )
}
