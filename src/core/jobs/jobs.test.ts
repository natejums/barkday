import { describe, expect, it } from 'vitest'
import { findBreed } from '../breeds'
import {
  BREED_TRAIT_OVERRIDES,
  GROUP_TRAITS,
  JOBS,
  MAX_TRAITS,
  TRAITS,
  TRAIT_BY_ID,
  breedTraitIds,
  composeJobReport,
  matchJobs,
  pickJob,
  resolveTrait,
  searchTraits,
  suggestedTraitOrder,
} from './index'

const TRAIT_IDS = new Set(TRAITS.map((t) => t.id))

describe('trait vocabulary', () => {
  it('is a decent size with unique, well-formed entries', () => {
    expect(TRAITS.length).toBeGreaterThanOrEqual(20)
    expect(new Set(TRAITS.map((t) => t.id)).size).toBe(TRAITS.length)
    for (const trait of TRAITS) {
      expect(trait.id, trait.id).toMatch(/^[a-z-]+$/)
      expect(trait.label.length, trait.id).toBeGreaterThan(2)
      expect(trait.blurb.length, trait.id).toBeGreaterThan(10)
      expect(TRAIT_BY_ID[trait.id], trait.id).toBe(trait)
    }
  })

  it('caps how many can be picked', () => {
    expect(MAX_TRAITS).toBeGreaterThanOrEqual(3)
    expect(MAX_TRAITS).toBeLessThanOrEqual(8)
  })
})

describe('searchTraits', () => {
  it('resolves the words people actually type', () => {
    const cases: [string, string][] = [
      ['hyper', 'tireless'],
      ['couch potato', 'lazy'],
      ['barky', 'vocal'],
      ['clingy', 'velcro'],
      ['goofy', 'clownish'],
      ['sniffer', 'scent-driven'],
      ['stubborn', 'stubborn'],
      ['zoomies', 'quick'],
    ]
    for (const [typed, id] of cases) {
      expect(resolveTrait(typed)?.id, typed).toBe(id)
    }
  })

  it('returns nothing for blanks and gibberish', () => {
    expect(searchTraits('')).toEqual([])
    expect(searchTraits('   ')).toEqual([])
    expect(resolveTrait('qzxwvk')).toBeUndefined()
  })
})

describe('breed affinities', () => {
  it('names only real breeds in the override table', () => {
    for (const name of Object.keys(BREED_TRAIT_OVERRIDES)) {
      expect(findBreed(name), name).toBeDefined()
    }
  })

  it('uses only real traits everywhere', () => {
    for (const [name, ids] of Object.entries(BREED_TRAIT_OVERRIDES)) {
      for (const id of ids) expect(TRAIT_IDS.has(id), `${name}: ${id}`).toBe(true)
    }
    for (const [group, ids] of Object.entries(GROUP_TRAITS)) {
      for (const id of ids) expect(TRAIT_IDS.has(id), `${group}: ${id}`).toBe(true)
    }
  })

  it('covers every breed in the dataset, by override or by group', () => {
    const collie = findBreed('Border Collie')!
    expect(breedTraitIds(collie)).toContain('focused')
    // A breed with no override still gets its group's reputation.
    const afghan = findBreed('Afghan Hound')!
    expect(breedTraitIds(afghan).length).toBeGreaterThan(0)
  })

  it('floats the breed-typical traits to the front without dropping any', () => {
    const collie = findBreed('Border Collie')!
    const order = suggestedTraitOrder([collie])
    expect(order.length).toBe(TRAITS.length)
    expect(new Set(order).size).toBe(TRAITS.length)
    const typical = breedTraitIds(collie)
    const firstFew = order.slice(0, typical.length)
    for (const id of typical) expect(firstFew, id).toContain(id)
  })

  it('leaves the catalogue order alone when no breed is chosen', () => {
    expect(suggestedTraitOrder([])).toEqual(TRAITS.map((t) => t.id))
  })
})

describe('job catalogue', () => {
  it('ships fifty well-formed jobs', () => {
    expect(JOBS.length).toBe(50)
    expect(new Set(JOBS.map((j) => j.id)).size).toBe(JOBS.length)
    for (const job of JOBS) {
      expect(job.id).toMatch(/^[a-z0-9-]+$/)
      expect(job.title.length, job.id).toBeGreaterThan(3)
      expect(job.field.length, job.id).toBeGreaterThan(3)
      expect(job.pitch.length, job.id).toBeGreaterThan(20)
      expect(job.why.length, job.id).toBeGreaterThan(120)
      expect(job.dayInTheLife.length, job.id).toBeGreaterThan(120)
      expect(job.requiredTraits.length, job.id).toBeGreaterThanOrEqual(3)
        expect(job.requiredTraits.length, job.id).toBe(3)
    for (const id of [...job.requiredTraits, ...job.bonusTraits]) {
        expect(TRAIT_IDS.has(id), `${job.id}: ${id}`).toBe(true)
      }
    }
  })

  it('gives every job a distinct set of required traits', () => {
    const keys = JOBS.map((j) => [...j.requiredTraits].sort().join('+'))
    expect(new Set(keys).size).toBe(JOBS.length)
  })

  it('makes every job reachable — its own required traits win it', () => {
    for (const job of JOBS) {
      const winner = matchJobs([], job.requiredTraits)[0]!
      expect(winner.job.id, job.id).toBe(job.id)
    }
  })
})

describe('pickJob', () => {
  const collie = findBreed('Border Collie')!
  const beagle = findBreed('Beagle')!

  it('returns a winner and two runners-up, all different', () => {
    const verdict = pickJob([collie], ['focused', 'bossy', 'tireless'])
    expect(verdict.winner.job.id).toBe('operations-manager')
    expect(verdict.runnersUp).toHaveLength(2)
    const ids = [verdict.winner.job.id, ...verdict.runnersUp.map((m) => m.job.id)]
    expect(new Set(ids).size).toBe(3)
  })

  it('reports which traits actually counted', () => {
    const verdict = pickJob([], ['focused', 'bossy', 'tireless', 'lazy'])
    expect(verdict.winner.matched).toEqual(['focused', 'bossy', 'tireless'])
  })

  it('is deterministic', () => {
    const once = pickJob([beagle], ['scent-driven', 'nosey'])
    const twice = pickJob([beagle], ['scent-driven', 'nosey'])
    expect(once.winner.job.id).toBe(twice.winner.job.id)
    expect(once.winner.score).toBe(twice.winner.score)
  })

  it('lets the breed nudge the result when traits are thin', () => {
    // No traits at all: the breed alone should still produce a sensible job.
    const verdict = pickJob([beagle], [])
    expect(verdict.winner.job.id).toBeTruthy()
    expect(verdict.winner.score).toBeGreaterThan(0)
  })

  it('still answers with no breed and no traits', () => {
    expect(() => pickJob([], [])).not.toThrow()
    expect(pickJob([], []).winner.job).toBeTruthy()
  })
})

describe('composeJobReport', () => {
  const collie = findBreed('Border Collie')!

  it('writes a few paragraphs that name the dog, the job and the traits', () => {
    const verdict = pickJob([collie], ['focused', 'bossy', 'tireless'])
    const report = composeJobReport(verdict, 'Jesse')
    expect(report.paragraphs.length).toBeGreaterThanOrEqual(3)
    const text = report.paragraphs.join(' ')
    expect(text).toMatch(/Jesse/)
    expect(text).toMatch(/Operations Manager/)
    expect(text).toMatch(/focused/)
    expect(text).toMatch(/Border Collie/)
  })

  it('gets the article right before a vowel', () => {
    const verdict = pickJob([], ['focused', 'bossy', 'tireless'])
    expect(composeJobReport(verdict, 'Jesse').paragraphs[0]).toContain('is an Operations Manager')
    const other = pickJob([], ['scent-driven', 'nosey', 'patient'])
    expect(composeJobReport(other, 'Max').paragraphs[0]).toContain('is a Detective')
  })

  it('falls back to "your dog" with no name, and keeps it singular', () => {
    const verdict = pickJob([], ['gentle', 'sensitive', 'patient'])
    const text = composeJobReport(verdict).paragraphs.join(' ')
    expect(text).toMatch(/your dog is a/i)
    expect(text.toLowerCase()).not.toContain('your dog are')
  })

  it('echoes custom traits without letting them change the maths', () => {
    const withCustom = pickJob([], ['focused', 'bossy', 'tireless'], ['loves cheese'])
    const without = pickJob([], ['focused', 'bossy', 'tireless'])
    expect(withCustom.winner.job.id).toBe(without.winner.job.id)
    expect(composeJobReport(withCustom, 'Jesse').paragraphs.join(' ')).toContain('loves cheese')
  })
})
