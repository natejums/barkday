import { useEffect, useMemo, useRef, useState } from 'react'
import {
  breedTraitIds,
  composeJobReport,
  findBreed,
  pickJob,
  suggestedTraitOrder,
  type Breed,
  type JobReport,
  type JobVerdict,
} from '../../core'
import { BreedCombobox } from '../components/BreedCombobox'
import { DogMascot } from './DogMascot'
import { TraitPicker } from './TraitPicker'
import { ShareButton } from '../share/ShareButton'

type Phase = 'idle' | 'loading' | 'reveal'

const MAX_BREEDS = 3
/** Long enough that the joke captions land, short enough to stay a joke. */
const LOADING_MS = 6000

/** The joke status lines, in order. The bar is honest; the captions are not. */
const LOADING_LINES: readonly string[] = [
  'Sniffing résumé…',
  'Checking references with the mailman…',
  'Calibrating zoomies…',
  'Pawing through the filing cabinet…',
  'Reviewing the squirrel incident…',
  'Woofing at HR…',
  'Printing the badge…',
]

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

interface Result {
  verdict: JobVerdict
  report: JobReport
  breed?: Breed | undefined
  name: string
}

export function JobView() {
  const [name, setName] = useState('')
  const [breedNames, setBreedNames] = useState<string[]>([''])
  const [traits, setTraits] = useState<readonly string[]>([])
  const [customTraits, setCustomTraits] = useState<readonly string[]>([])
  const [phase, setPhase] = useState<Phase>('idle')
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState<Result | null>(null)
  const mascotRef = useRef<SVGSVGElement>(null)

  const breeds = useMemo(
    () => breedNames.map((n) => (n.trim() ? findBreed(n) : undefined)).filter((b): b is Breed => !!b),
    [breedNames],
  )

  const order = useMemo(() => suggestedTraitOrder(breeds), [breeds])

  // Which traits are breed-typical, and which breed vouches for each.
  const typical = useMemo(() => {
    const map = new Map<string, string>()
    for (const breed of breeds) {
      for (const id of breedTraitIds(breed)) if (!map.has(id)) map.set(id, breed.name)
    }
    return map
  }, [breeds])

  const ready = traits.length + customTraits.length > 0

  useEffect(() => {
    if (phase !== 'loading') return
    if (prefersReducedMotion()) {
      setPhase('reveal')
      return
    }
    const start = Date.now()
    const id = window.setInterval(() => {
      const next = Math.min(1, (Date.now() - start) / LOADING_MS)
      setProgress(next)
      if (next >= 1) {
        window.clearInterval(id)
        setPhase('reveal')
      }
    }, 60)
    return () => window.clearInterval(id)
  }, [phase])

  function go() {
    if (!ready) return
    const verdict = pickJob(breeds, traits, customTraits)
    setResult({
      verdict,
      report: composeJobReport(verdict, name),
      breed: breeds[0],
      name: name.trim(),
    })
    setProgress(0)
    setPhase('loading')
  }

  function updateBreed(index: number, value: string) {
    setBreedNames((current) => current.map((n, i) => (i === index ? value : n)))
  }

  const lineIndex = Math.min(LOADING_LINES.length - 1, Math.floor(progress * LOADING_LINES.length))

  return (
    <div className="job">
      <section className="card job__quiz">
        <h2 className="job__question">What job would your dog have in the human world?</h2>
        <p className="card__subtitle">
          Tell us who they are. We'll tell you what they'd do for a living — and why. This one is
          purely for fun: no health claims, no science, just a dog with a career.
        </p>

        <div className="field">
          <label className="field__label" htmlFor="job-name">
            Their name{' '}
            <span className="field__help" style={{ display: 'inline' }}>(optional)</span>
          </label>
          <input
            id="job-name"
            className="input"
            type="text"
            placeholder="Rufus"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {breedNames.map((value, index) => (
          <BreedCombobox
            key={index}
            label={breedNames.length > 1 ? `Breed ${index + 1}` : 'Breed'}
            showHelp={index === breedNames.length - 1}
            showLifespan={false}
            value={value}
            onChange={(breedName) => updateBreed(index, breedName)}
          />
        ))}

        {breedNames.length < MAX_BREEDS ? (
          <button
            type="button"
            className="link-button"
            onClick={() => setBreedNames((c) => [...c, ''])}
          >
            + Add another breed (it's a mix)
          </button>
        ) : null}

        <TraitPicker
          traits={traits}
          customTraits={customTraits}
          order={order}
          typical={typical}
          onChange={(t, c) => {
            setTraits(t)
            setCustomTraits(c)
          }}
        />

        <button type="button" className="go" disabled={!ready} onClick={go}>
          {phase === 'reveal' ? 'Run it again' : 'Go'}
        </button>
        {!ready ? (
          <p className="field__help">Add at least one trait and we'll get to work.</p>
        ) : null}
      </section>

      {phase === 'loading' ? (
        <section
          className="card job__loading"
          role="status"
          aria-live="polite"
          onClick={() => setPhase('reveal')}
        >
          <p className="job__loadingline">{LOADING_LINES[lineIndex]}</p>
          <div className="job__bar">
            <div className="job__barfill" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
          <button type="button" className="link-button" onClick={() => setPhase('reveal')}>
            Skip
          </button>
        </section>
      ) : null}

      {phase === 'reveal' && result ? (
        <section className="card job__reveal" aria-labelledby="job-title">
          <div className="job__art">
            <DogMascot
              breed={result.breed}
              jobId={result.verdict.winner.job.id}
              jobTitle={result.verdict.winner.job.title}
              size={440}
              svgRef={mascotRef}
            />
          </div>

          <p className="job__eyebrow">{result.name || 'Your dog'} is a…</p>
          <h3 className="job__title" id="job-title">
            {result.verdict.winner.job.title}
          </h3>
          <p className="job__field">{result.verdict.winner.job.field}</p>
          <p className="job__pitch">{result.verdict.winner.job.pitch}</p>

          <div className="job__body">
            {result.report.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {result.verdict.runnersUp.length > 0 ? (
            <p className="job__runners">
              Also shortlisted:{' '}
              {result.verdict.runnersUp.map((m) => m.job.title).join(' · ')}
            </p>
          ) : null}

          <ShareButton
            label="Share this"
            artRef={mascotRef}
            filename="barkday-dog-job.png"
            url="https://natejums.github.io/barkday/#job"
            card={{
              eyebrow: `${result.name || 'My dog'} is a…`,
              headline: result.verdict.winner.job.title,
              subline: result.verdict.winner.job.pitch,
              accent: '#F3E2C8',
              facts: [
                ...(result.breed ? [{ label: 'Breed', value: result.breed.name }] : []),
                { label: 'Department', value: result.verdict.winner.job.field },
              ],
            }}
            text={`${result.name || 'My dog'} would be a ${result.verdict.winner.job.title}. Find out what yours would do for a living:`}
          />
        </section>
      ) : null}
    </div>
  )
}
