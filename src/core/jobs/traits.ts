/**
 * The personality vocabulary for the job quiz.
 *
 * Human, not psychometric: words an owner would actually use about their dog.
 * This tab is for fun, and every entry is written to be recognised in a
 * second rather than defended in a journal. Each carries synonyms so a typed
 * word lands on the nearest thing we know — "hyper" finds Tireless, "houdini"
 * finds Escape artist.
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
  { id: 'loyal', label: 'Loyal', blurb: 'Picked you once and never revisited the decision.', synonyms: ['devoted', 'faithful', 'ride or die', 'one person dog'] },
  { id: 'playful', label: 'Playful', blurb: 'Everything is a game if you are brave enough.', synonyms: ['fun', 'bouncy', 'loves games', 'frisky'] },
  { id: 'anxious', label: 'Anxious', blurb: 'Has concerns. Several. Ongoing.', synonyms: ['nervous', 'worried', 'skittish', 'jumpy', 'scared'] },
  { id: 'friendly', label: 'Friendly', blurb: 'Has never met a stranger, only a delay.', synonyms: ['social', 'loves everyone', 'outgoing', 'sociable'] },
  { id: 'smart', label: 'Smart', blurb: 'Worked out the latch. Did not mention it.', synonyms: ['clever', 'intelligent', 'bright', 'problem solver', 'genius'] },
  { id: 'grumpy', label: 'Grumpy', blurb: 'Tolerates this. Barely. Under protest.', synonyms: ['cranky', 'crotchety', 'judgy', 'moody', 'curmudgeon'] },
  { id: 'cuddly', label: 'Cuddly', blurb: 'A weighted blanket with opinions.', synonyms: ['snuggly', 'affectionate', 'lap dog', 'loves hugs'] },
  { id: 'chewer', label: 'Chewer', blurb: 'Reviews your furniture with their teeth.', synonyms: ['chews everything', 'shredder', 'teething', 'destroys toys'] },
  { id: 'escape-artist', label: 'Escape artist', blurb: 'The fence is a suggestion.', synonyms: ['houdini', 'runs off', 'climbs fences', 'bolter', 'wanderer'] },
  { id: 'water-loving', label: 'Water-loving', blurb: 'Will find the only puddle in the county.', synonyms: ['swimmer', 'loves water', 'loves the lake', 'puddles', 'otter'] },
  { id: 'digger', label: 'Digger', blurb: 'Unlicensed groundworks contractor.', synonyms: ['digs holes', 'excavator', 'gardener'] },
  { id: 'polite', label: 'Polite', blurb: 'Waits, sits, and does not make it weird.', synonyms: ['well mannered', 'good manners', 'well behaved', 'proper'] },
  { id: 'jealous', label: 'Jealous', blurb: 'That is their human and you are standing close.', synonyms: ['possessive', 'green eyed', 'territorial over me'] },
  { id: 'observant', label: 'Observant', blurb: 'Noticed you moved the bin. Three days ago.', synonyms: ['notices everything', 'eagle eyed', 'detail', 'sharp'] },
  { id: 'graceful', label: 'Graceful', blurb: 'Moves like the floor belongs to them.', synonyms: ['light on their feet', 'smooth', 'poised', 'balletic'] },
  { id: 'clumsy', label: 'Clumsy', blurb: 'All four legs, no steering.', synonyms: ['derpy', 'trips', 'uncoordinated', 'goofball', 'oaf'] },
  { id: 'stoic', label: 'Stoic', blurb: 'Does not complain. About anything. Ever.', synonyms: ['unbothered', 'uncomplaining', 'hardy', 'unflappable'] },
  { id: 'territorial', label: 'Territorial', blurb: 'The sofa is sovereign land.', synonyms: ['guards the yard', 'defends the house', 'owns the place'] },
  { id: 'mischievous', label: 'Mischievous', blurb: 'Plans things. Executes them at 3am.', synonyms: ['sneaky', 'trouble', 'schemer', 'naughty', 'rascal'] },
  { id: 'optimistic', label: 'Optimistic', blurb: 'Certain that today is the day.', synonyms: ['happy', 'sunny', 'cheerful', 'upbeat', 'tail always wagging'] },
  { id: 'shy', label: 'Shy', blurb: 'Needs a minute. Then needs another minute.', synonyms: ['timid', 'hides', 'slow to warm up', 'bashful'] },
  { id: 'competitive', label: 'Competitive', blurb: 'Does not believe in a friendly game.', synonyms: ['must win', 'hates losing', 'sporty', 'wants to be first'] },
  { id: 'routine-bound', label: 'Routine-bound', blurb: 'Dinner is at six. It has always been at six.', synonyms: ['clock watcher', 'schedule', 'same every day', 'punctual'] },
  { id: 'hoarder', label: 'Hoarder', blurb: 'Maintains a private collection of your socks.', synonyms: ['steals things', 'collects', 'thief', 'takes socks', 'stashes'] },
  { id: 'picky', label: 'Picky', blurb: 'Has standards and will not be moved on them.', synonyms: ['fussy', 'fussy eater', 'particular', 'choosy'] },
  { id: 'snorer', label: 'Snorer', blurb: 'Sleeps with the volume on.', synonyms: ['snores', 'loud sleeper', 'grunts', 'sleep talker'] },
  { id: 'slobbery', label: 'Slobbery', blurb: 'Leaves a signature on every surface.', synonyms: ['drooly', 'drools', 'wet', 'slobber'] },
  { id: 'tidy', label: 'Tidy', blurb: 'Puts the toy back. Unprompted. Unsettling.', synonyms: ['neat', 'fastidious', 'clean', 'organised'] },
  { id: 'forgiving', label: 'Forgiving', blurb: 'You stepped on them and they apologised.', synonyms: ['never holds a grudge', 'good natured', 'tolerant', 'easy to forgive'] },
  { id: 'impatient', label: 'Impatient', blurb: 'The whining begins at four minutes.', synonyms: ['whiny', 'cannot wait', 'restless', 'antsy'] },
  { id: 'charming', label: 'Charming', blurb: 'Has talked their way out of everything so far.', synonyms: ['flirt', 'wins people over', 'suave', 'smooth talker'] },
  { id: 'resourceful', label: 'Resourceful', blurb: 'Opens doors. Literally.', synonyms: ['figures it out', 'inventive', 'crafty', 'practical'] },
  { id: 'sunbather', label: 'Sunbather', blurb: 'Follows the warm patch across the floor all day.', synonyms: ['loves the sun', 'solar powered', 'basks', 'warm spot'] },
  { id: 'early-riser', label: 'Early riser', blurb: 'Dawn is a personal invitation.', synonyms: ['up at dawn', 'morning dog', 'wakes me up', 'alarm clock'] },
  { id: 'night-owl', label: 'Night owl', blurb: 'Comes alive the moment the light goes off.', synonyms: ['nocturnal', 'up at night', 'midnight zoomies'] },
  { id: 'climber', label: 'Climber', blurb: 'Has been on the counter. Will be again.', synonyms: ['gets on the table', 'counter surfer', 'scales furniture'] },
  { id: 'people-watcher', label: 'People-watcher', blurb: 'Runs surveillance from the front window.', synonyms: ['window dog', 'watches the street', 'nosy neighbour'] },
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
