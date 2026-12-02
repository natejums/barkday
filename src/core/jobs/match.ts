/**
 * Scoring a dog against the job catalogue.
 *
 * Deterministic from end to end: the same breeds and the same traits always
 * produce the same career. There is no randomness anywhere — if the quiz told
 * you your dog was a Night Watchman, it will say so again tomorrow.
 */

import type { Breed } from '../types'
import { traitAffinity } from './breedTraits'
import { JOBS, type Job } from './jobs'

export interface JobMatch {
  job: Job
  score: number
  /** The traits the visitor picked that actually counted toward this job. */
  matched: readonly string[]
  /** How many of the job's required traits were picked. Used for tie-breaks. */
  requiredHits: number
}

export interface JobVerdict {
  winner: JobMatch
  runnersUp: readonly JobMatch[]
  breeds: readonly Breed[]
  /** Canonical traits the visitor chose. */
  traits: readonly string[]
  /** Free text that matched no trait, kept for the joke rather than the maths. */
  customTraits: readonly string[]
}

const REQUIRED_WEIGHT = 3
const BONUS_WEIGHT = 1.5
const AFFINITY_WEIGHT = 0.6
const SIZE_WEIGHT = 1

/** Rank every job for this dog, best first. */
export function matchJobs(breeds: readonly Breed[], traitIds: readonly string[]): JobMatch[] {
  const affinity = traitAffinity(breeds)
  const dominantSize = breeds[0]?.sizeClass

  const scored = JOBS.map((job, index) => {
    const required = new Set(job.requiredTraits)
    const bonus = new Set(job.bonusTraits)

    let score = 0
    let requiredHits = 0
    const matched: string[] = []

    for (const traitId of traitIds) {
      if (required.has(traitId)) {
        score += REQUIRED_WEIGHT
        requiredHits += 1
        matched.push(traitId)
      } else if (bonus.has(traitId)) {
        score += BONUS_WEIGHT
        matched.push(traitId)
      }
    }

    // The breed nudges, it does not decide: a gentle thumb on the scale for the
    // jobs this breed is reputed to suit.
    for (const traitId of job.requiredTraits) {
      score += (affinity.get(traitId) ?? 0) * AFFINITY_WEIGHT
    }

    if (dominantSize && job.sizeBias?.includes(dominantSize)) score += SIZE_WEIGHT

    return { job, score, matched, requiredHits, index }
  })

  scored.sort(
    (a, b) => b.score - a.score || b.requiredHits - a.requiredHits || a.index - b.index,
  )

  return scored.map(({ job, score, matched, requiredHits }) => ({
    job,
    score,
    matched,
    requiredHits,
  }))
}

/** The winner plus two runners-up. */
export function pickJob(
  breeds: readonly Breed[],
  traitIds: readonly string[],
  customTraits: readonly string[] = [],
): JobVerdict {
  const ranked = matchJobs(breeds, traitIds)
  return {
    winner: ranked[0]!,
    runnersUp: ranked.slice(1, 3),
    breeds,
    traits: traitIds,
    customTraits,
  }
}
