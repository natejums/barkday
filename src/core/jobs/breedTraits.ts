/**
 * Which personality traits a breed is *reputed* for.
 *
 * An affectionate generalisation, not science. The breed dataset this project
 * runs on carries weight, lifespan and health — nothing about temperament — so
 * this is built from the AKC-style group, with hand-written overrides for the
 * breeds whose reputations are specific enough that a group guess would be
 * funny-wrong (a Basenji is not a generic hound; a Husky is not a generic
 * working dog).
 *
 * It only ever *suggests*: the quiz surfaces these traits first, and the
 * visitor is free to ignore every one of them.
 */

import type { Breed } from '../types'
import { TRAITS } from './traits'

/** Group-level reputations, used when a breed has no override of its own. */
export const GROUP_TRAITS: Readonly<Record<string, readonly string[]>> = {
  Herding: ['focused', 'bossy', 'tireless', 'eager-to-please', 'smart'],
  Hound: ['scent-driven', 'independent', 'vocal', 'patient', 'escape-artist'],
  Sporting: ['eager-to-please', 'tireless', 'gentle', 'food-motivated', 'water-loving'],
  Terrier: ['bold', 'stubborn', 'chaotic', 'quick', 'digger'],
  Toy: ['velcro', 'vocal', 'dignified', 'dramatic', 'cuddly'],
  Working: ['vigilant', 'strong', 'brave', 'patient', 'loyal'],
  'Non-Sporting': ['clownish', 'stubborn', 'dignified', 'sensitive', 'friendly'],
  'Mixed & Designer': ['eager-to-please', 'clownish', 'gentle', 'nosey', 'playful'],
}

const FALLBACK_TRAITS: readonly string[] = ['gentle', 'nosey', 'eager-to-please']

/**
 * Breeds with a reputation too specific for their group.
 * Keyed by canonical breed name; a test keeps every key resolvable.
 */
export const BREED_TRAIT_OVERRIDES: Readonly<Record<string, readonly string[]>> = {
  'Border Collie': ['focused', 'tireless', 'bossy', 'quick'],
  'Australian Shepherd': ['tireless', 'focused', 'bossy', 'eager-to-please'],
  'Australian Cattle Dog': ['bossy', 'tireless', 'stubborn', 'vigilant'],
  'Shetland Sheepdog': ['vocal', 'sensitive', 'eager-to-please', 'focused'],
  'Pembroke Welsh Corgi': ['bossy', 'vocal', 'clownish', 'stubborn'],
  'German Shepherd Dog': ['vigilant', 'focused', 'brave', 'suspicious'],
  'Belgian Malinois': ['tireless', 'focused', 'brave', 'vigilant'],
  'Siberian Husky': ['independent', 'chaotic', 'vocal', 'tireless'],
  'Samoyed': ['clownish', 'vocal', 'gentle', 'tireless'],
  'Akita': ['aloof', 'dignified', 'vigilant', 'stubborn'],
  'Shiba Inu': ['independent', 'stubborn', 'dignified', 'dramatic'],
  'Chow Chow': ['aloof', 'dignified', 'stubborn', 'suspicious'],
  'Basenji': ['independent', 'aloof', 'quick', 'chaotic'],
  'Bloodhound': ['scent-driven', 'patient', 'stubborn', 'gentle'],
  'Basset Hound': ['scent-driven', 'lazy', 'stubborn', 'gentle'],
  'Beagle': ['scent-driven', 'vocal', 'food-motivated', 'nosey'],
  'Greyhound': ['lazy', 'quick', 'gentle', 'dignified'],
  'Whippet': ['lazy', 'quick', 'sensitive', 'gentle'],
  'Irish Wolfhound': ['gentle', 'dignified', 'patient', 'strong'],
  'Afghan Hound': ['aloof', 'dignified', 'independent', 'dramatic'],
  'Rhodesian Ridgeback': ['independent', 'brave', 'strong', 'aloof'],
  'Labrador Retriever': ['food-motivated', 'eager-to-please', 'tireless', 'gentle'],
  'Golden Retriever': ['gentle', 'eager-to-please', 'sensitive', 'food-motivated'],
  'Cocker Spaniel': ['eager-to-please', 'sensitive', 'velcro', 'gentle'],
  'Vizsla': ['velcro', 'tireless', 'sensitive', 'eager-to-please'],
  'Weimaraner': ['velcro', 'tireless', 'dramatic', 'nosey'],
  'Jack Russell Terrier': ['chaotic', 'bold', 'quick', 'stubborn'],
  'Bull Terrier': ['clownish', 'stubborn', 'strong', 'chaotic'],
  'Staffordshire Bull Terrier': ['brave', 'strong', 'gentle', 'clownish'],
  'Scottish Terrier': ['dignified', 'stubborn', 'aloof', 'bold'],
  'Miniature Schnauzer': ['vocal', 'vigilant', 'bold', 'nosey'],
  'Yorkshire Terrier': ['bold', 'vocal', 'dignified', 'velcro'],
  'Chihuahua': ['bold', 'vocal', 'velcro', 'suspicious'],
  'Pomeranian': ['vocal', 'dramatic', 'bold', 'dignified'],
  'Papillon': ['quick', 'eager-to-please', 'focused', 'vocal'],
  'Maltese': ['velcro', 'dignified', 'sensitive', 'dramatic'],
  'Pekingese': ['dignified', 'stubborn', 'aloof', 'lazy'],
  'Shih Tzu': ['velcro', 'dignified', 'clownish', 'patient'],
  'Cavalier King Charles Spaniel': ['velcro', 'gentle', 'sensitive', 'eager-to-please'],
  'Pug': ['clownish', 'food-motivated', 'velcro', 'lazy'],
  'French Bulldog': ['clownish', 'stubborn', 'velcro', 'dramatic'],
  'Bulldog': ['lazy', 'stubborn', 'patient', 'clownish'],
  'Boston Terrier': ['clownish', 'quick', 'velcro', 'bold'],
  'Bichon Frise': ['clownish', 'eager-to-please', 'velcro', 'dramatic'],
  'Dalmatian': ['tireless', 'bold', 'chaotic', 'vigilant'],
  'Poodle (Standard)': ['focused', 'dignified', 'eager-to-please', 'sensitive'],
  'Dachshund': ['stubborn', 'bold', 'scent-driven', 'vocal'],
  'Rottweiler': ['vigilant', 'strong', 'brave', 'patient'],
  'Doberman Pinscher': ['vigilant', 'focused', 'brave', 'velcro'],
  'Boxer': ['clownish', 'tireless', 'brave', 'velcro'],
  'Great Dane': ['gentle', 'velcro', 'lazy', 'dramatic'],
  'Mastiff': ['patient', 'strong', 'lazy', 'vigilant'],
  'Saint Bernard': ['gentle', 'patient', 'strong', 'lazy'],
  'Newfoundland': ['gentle', 'patient', 'strong', 'brave'],
  'Bernese Mountain Dog': ['gentle', 'patient', 'strong', 'sensitive'],
  'Great Pyrenees': ['independent', 'vigilant', 'patient', 'stubborn'],
}

/** The traits a single breed is known for. */
export function breedTraitIds(breed: Breed): readonly string[] {
  return BREED_TRAIT_OVERRIDES[breed.name] ?? GROUP_TRAITS[breed.group] ?? FALLBACK_TRAITS
}

/** How much weight each breed in a mix carries. First breed dominates. */
const MIX_WEIGHTS: readonly number[] = [1, 0.6, 0.4]

/**
 * Pooled trait affinity for up to three breeds, as a 0–1 score per trait.
 *
 * The first breed counts most, because that is how people describe a mix —
 * "mostly collie, bit of something else".
 */
export function traitAffinity(breeds: readonly Breed[]): Map<string, number> {
  const scores = new Map<string, number>()
  breeds.slice(0, MIX_WEIGHTS.length).forEach((breed, index) => {
    const weight = MIX_WEIGHTS[index] ?? 0.4
    for (const traitId of breedTraitIds(breed)) {
      scores.set(traitId, (scores.get(traitId) ?? 0) + weight)
    }
  })

  const max = Math.max(1, ...scores.values())
  for (const [id, value] of scores) scores.set(id, value / max)
  return scores
}

/**
 * Every trait, ordered with the breed's typical ones first.
 *
 * Stable within each band, so bubbles never shuffle unpredictably — they only
 * ever lift the breed-typical ones to the front.
 */
export function suggestedTraitOrder(breeds: readonly Breed[]): string[] {
  const affinity = traitAffinity(breeds)
  const order = TRAITS.map((t, index) => ({ id: t.id, index, score: affinity.get(t.id) ?? 0 }))
  order.sort((a, b) => b.score - a.score || a.index - b.index)
  return order.map((entry) => entry.id)
}
