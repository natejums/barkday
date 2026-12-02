/**
 * The job quiz: what your dog would do for a living.
 *
 * Pure, dependency-free and deterministic, like the rest of the engine — but
 * unlike the rest of the engine, this part is entirely for fun and makes no
 * claim about any dog's health, lifespan or temperament.
 */

export { TRAITS, TRAIT_BY_ID, MAX_TRAITS, traitLabel, searchTraits, resolveTrait } from './traits'
export type { Trait } from './traits'

export {
  GROUP_TRAITS,
  BREED_TRAIT_OVERRIDES,
  breedTraitIds,
  traitAffinity,
  suggestedTraitOrder,
} from './breedTraits'

export { JOBS, JOB_BY_ID } from './jobs'
export type { Job } from './jobs'

export { matchJobs, pickJob } from './match'
export type { JobMatch, JobVerdict } from './match'

export { composeJobReport } from './compose'
export type { JobReport } from './compose'
