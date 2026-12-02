/**
 * The personality vocabulary for the job quiz.
 *
 * Deliberately small and human: words an owner would actually use about their
 * dog, not a psychometric instrument. This tab is for fun, and the trait list
 * is written to be recognised in a second, not to be defensible in a journal.
 */

export interface Trait {
  id: string
  label: string
  /** Shown on the bubble's tooltip and used by the typed-text matcher. */
  blurb: string
  /** Extra words someone might type that should resolve to this trait. */
  synonyms: readonly string[]
}

export const TRAITS: readonly Trait[] = [
  { id: 'focused', label: 'Focused', blurb: 'Locks on and does not let go.', synonyms: ['intense', 'serious', 'driven', 'attentive'] },
  { id: 'tireless', label: 'Tireless', blurb: 'The battery does not run out.', synonyms: ['energetic', 'hyper', 'high energy', 'active', 'athletic'] },
  { id: 'bossy', label: 'Bossy', blurb: 'Has opinions about how you should be doing that.', synonyms: ['pushy', 'opinionated', 'herder', 'demanding'] },
  { id: 'scent-driven', label: 'Nose-driven', blurb: 'The nose files the reports and the dog obeys.', synonyms: ['sniffer', 'smells everything', 'tracker', 'nose'] },
  { id: 'independent', label: 'Independent', blurb: 'Loves you. Does not need you.', synonyms: ['aloof-ish', 'self sufficient', 'does their own thing', 'free spirit'] },
  { id: 'vocal', label: 'Vocal', blurb: 'Has a comment about everything.', synonyms: ['barky', 'talkative', 'loud', 'howler', 'noisy'] },
  { id: 'bold', label: 'Bold', blurb: 'Walks in like they own the lease.', synonyms: ['confident', 'fearless', 'cocky', 'audacious'] },
  { id: 'stubborn', label: 'Stubborn', blurb: 'Heard you. Considered it. No.', synonyms: ['willful', 'defiant', 'headstrong', 'pigheaded'] },
  { id: 'velcro', label: 'Velcro', blurb: 'Follows you into the bathroom.', synonyms: ['clingy', 'shadow', 'attached', 'needy', 'glued to me'] },
  { id: 'aloof', label: 'Aloof', blurb: 'Will see you now. Briefly.', synonyms: ['standoffish', 'reserved', 'cool', 'distant'] },
  { id: 'gentle', label: 'Gentle', blurb: 'Soft with everyone, especially the small ones.', synonyms: ['sweet', 'kind', 'soft', 'tender', 'calm'] },
  { id: 'clownish', label: 'Clownish', blurb: 'Would do anything for a laugh. Has.', synonyms: ['goofy', 'silly', 'funny', 'derp', 'clown'] },
  { id: 'vigilant', label: 'Vigilant', blurb: 'On duty. Always. Unpaid.', synonyms: ['alert', 'watchful', 'guard', 'protective', 'watchdog'] },
  { id: 'eager-to-please', label: 'Eager to please', blurb: 'Lives for the "good dog".', synonyms: ['obedient', 'trainable', 'people pleaser', 'helpful'] },
  { id: 'sensitive', label: 'Sensitive', blurb: 'Reads the room before you do.', synonyms: ['empathetic', 'emotional', 'soft hearted', 'intuitive'] },
  { id: 'dignified', label: 'Dignified', blurb: 'Carries themselves like old money.', synonyms: ['regal', 'proud', 'elegant', 'posh', 'classy'] },
  { id: 'nosey', label: 'Nosey', blurb: 'Must know what is in that bag.', synonyms: ['curious', 'inquisitive', 'investigative', 'snoop'] },
  { id: 'chaotic', label: 'Chaotic', blurb: 'A weather event with paws.', synonyms: ['crazy', 'wild', 'menace', 'unhinged', 'gremlin', 'destructive'] },
  { id: 'patient', label: 'Patient', blurb: 'Will wait. Genuinely will.', synonyms: ['chill', 'relaxed', 'easygoing', 'steady', 'mellow'] },
  { id: 'suspicious', label: 'Suspicious', blurb: 'Does not trust that delivery driver. Never will.', synonyms: ['wary', 'distrustful', 'paranoid', 'cautious'] },
  { id: 'food-motivated', label: 'Food-motivated', blurb: 'Would sell you for one (1) crisp.', synonyms: ['greedy', 'foodie', 'treat driven', 'hungry', 'snack'] },
  { id: 'dramatic', label: 'Dramatic', blurb: 'The limp disappears when the treat appears.', synonyms: ['theatrical', 'extra', 'diva', 'attention seeking'] },
  { id: 'brave', label: 'Brave', blurb: 'Goes first. Checks later.', synonyms: ['courageous', 'tough', 'gutsy', 'daring'] },
  { id: 'lazy', label: 'Professionally lazy', blurb: 'An expert in the field of lying down.', synonyms: ['sleepy', 'couch potato', 'sloth', 'low energy', 'naps'] },
  { id: 'quick', label: 'Quick', blurb: 'Gone before the sentence ends.', synonyms: ['fast', 'speedy', 'zoomies', 'agile', 'nimble'] },
  { id: 'strong', label: 'Strong', blurb: 'Structurally, a small tractor.', synonyms: ['powerful', 'muscular', 'sturdy', 'tank', 'beefy'] },
]

export const TRAIT_BY_ID: Readonly<Record<string, Trait>> = Object.fromEntries(
  TRAITS.map((t) => [t.id, t]),
)

export function traitLabel(id: string): string {
  return TRAIT_BY_ID[id]?.label ?? id
}

/** The most traits anyone can pick, so the answer stays sharp. */
export const MAX_TRAITS = 5

function normalise(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
}

/**
 * Resolve typed text to traits, best first.
 *
 * Deliberately forgiving: someone typing "hyper" or "couch potato" should land
 * on a real trait rather than be told they typed the wrong word.
 */
export function searchTraits(query: string, limit = 6): Trait[] {
  const q = normalise(query)
  if (!q) return []

  return TRAITS.map((trait) => {
    const label = normalise(trait.label)
    const id = normalise(trait.id)
    let score = 0
    if (label === q || id === q) score = 100
    else if (trait.synonyms.some((s) => normalise(s) === q)) score = 90
    else if (label.startsWith(q) || id.startsWith(q)) score = 80
    else if (trait.synonyms.some((s) => normalise(s).startsWith(q))) score = 70
    else if (label.includes(q) || id.includes(q)) score = 60
    else if (trait.synonyms.some((s) => normalise(s).includes(q))) score = 50
    else if (normalise(trait.blurb).includes(q) && q.length >= 4) score = 20
    return { trait, score }
  })
    .filter((e) => e.score > 0)
    .sort((a, b) => b.score - a.score || a.trait.label.localeCompare(b.trait.label))
    .slice(0, limit)
    .map((e) => e.trait)
}

/** The single best match for typed text, or undefined when nothing fits. */
export function resolveTrait(query: string): Trait | undefined {
  return searchTraits(query, 1)[0]
}
