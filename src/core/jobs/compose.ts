/**
 * Writing up the verdict.
 *
 * Composed in the browser from the structured match — no language model, no
 * network, no API key. The comedy is authored per job; this file does the
 * personalising, weaving in the dog's name, the traits the visitor actually
 * picked, and the breeds behind them.
 */

import { breedTraitIds } from './breedTraits'
import { traitLabel } from './traits'
import type { JobVerdict } from './match'

export interface JobReport {
  paragraphs: readonly string[]
}

/** "a, b and c" */
function list(items: readonly string[]): string {
  if (items.length === 0) return ''
  if (items.length === 1) return items[0]!
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
}

function lower(value: string): string {
  return value.charAt(0).toLowerCase() + value.slice(1)
}

/** "a" or "an" — every job title in the catalogue is a plain English noun phrase. */
function article(word: string): string {
  return /^[aeiou]/i.test(word.trim()) ? 'an' : 'a'
}

export function composeJobReport(verdict: JobVerdict, name?: string): JobReport {
  const display = name?.trim()
  const Name = display || 'Your dog'
  const lowerName = display || 'your dog'
  const { job, matched } = verdict.winner

  const paragraphs: string[] = []

  // 1 — the ruling, then what the job actually is.
  paragraphs.push(
    `After careful review of the application, ${lowerName} is ${article(job.title)} ${job.title}. ${job.why}`,
  )

  // 2 — the receipts: the traits they picked, and the breeds behind them.
  const citedTraits = matched.length > 0 ? matched : verdict.traits
  const traitWords = citedTraits.map((id) => lower(traitLabel(id)))
  const citation =
    traitWords.length > 0
      ? `You told us ${lowerName} is ${list(traitWords)}. That is not a personality — that is a job description, and HR simply never filed it.`
      : `We had almost nothing to go on and ${lowerName} still interviewed well.`

  const breedBits = verdict.breeds.slice(0, 3).map((breed) => {
    const words = breedTraitIds(breed).slice(0, 3).map((id) => lower(traitLabel(id)))
    return `${breed.name} (${list(words)})`
  })
  const breedLine =
    breedBits.length === 0
      ? ''
      : breedBits.length === 1
        ? ` The ${breedBits[0]} in them does the rest of the talking.`
        : ` The mix helps: ${list(breedBits)} is a combination with opinions.`

  const customLine =
    verdict.customTraits.length > 0
      ? ` We also noted "${list(verdict.customTraits)}", which appears on no recognised competency framework but was taken seriously regardless.`
      : ''

  paragraphs.push(`${citation}${breedLine}${customLine}`)

  // 3 — the bit, played out.
  paragraphs.push(`${Name}'s working day: ${lower(job.dayInTheLife)}`)

  return { paragraphs }
}
