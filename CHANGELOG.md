# Changelog

All notable changes to Barkday are recorded here. Dates are ISO 8601.

## [2.3.1] — 2026-12-08

### Changed

- **The dogs now sit down.** Fifty identical standing dogs read as one drawing
  recoloured fifty times, however good the linework was. The silhouette has
  been split into a head and a body so a pose swaps only the body: desk work,
  watch-keeping and anything done indoors now sits, with a folded hind foot
  and the tail curled at the rump, while physical and outdoor work stays on
  its feet. The head stays in the same place either way, so headgear and faces
  need no per-pose adjustment.
- **Shading.** Flat fills alone read as a sticker. Every pose now carries a
  shadow under the jaw, chest and belly and a highlight along the spine, which
  gives the drawing a light direction and makes the dog look rounded rather
  than cut out.
- The vest was reshaped to sit correctly on both poses, since it is clipped to
  the silhouette and one generous shape covers both.

## [2.3.0] — 2026-12-08

### Added

- **Thirty-five more jobs, taking the catalogue to fifty.** Lifeguard,
  Archaeologist, Locksmith, Baker, Nightclub DJ, High-Rise Window Cleaner,
  Investigative Journalist, Head of Sales, Structural Engineer, Olympic
  Sprinter, Train Conductor, Kindergarten Teacher, Archivist, Sommelier,
  Close Protection Officer, Door Supervisor, Air Traffic Controller, Estate
  Agent, Chief Mischief Officer, Health & Safety Inspector, Massage
  Therapist, Toy Tester, House Painter, Mediator, Courier, Professor
  Emeritus, Head Barista, Landscape Gardener, Mountain Guide, Sleep
  Researcher, Antiques Dealer, Professional Organiser, Yoga Instructor,
  Weather Forecaster and Content Creator.
- Each is written against the trait vocabulary added in 2.2.0, so the thirty-
  seven newer traits now decide roles of their own rather than only nudging
  the original fifteen — a Houdini gets Locksmith, a snorer gets Sleep
  Researcher, a dog that digs gets Archaeologist or Landscape Gardener.
- **Thirty-five new illustrations**, one per job, in the same flat
  heavy-outline style: uniform, headgear and prop on the dog, and a faint
  scene behind it — water, a skyline, rails, mountains, disco beams, shelves.

### Notes

- Every job still has exactly three required traits and a required set that
  no other job shares, which is what keeps all fifty individually reachable.
  There is a test for it.

## [2.2.0] — 2026-12-04

### Added

- **A share button on every report.** Classic, 2.0 and Dog job each build a
  1080x1920 card and hand it to the system share sheet, so Instagram, TikTok,
  Facebook, WhatsApp and the rest receive a real image file and can post it
  straight to a story or a reel. 9:16 is the frame every one of them wants,
  and it still crops politely into a feed post. The job card bakes in the
  dog's own illustration. Where a browser cannot share files — most desktops —
  the card downloads and the link goes to the clipboard instead.
- **Thirty-seven more personality traits**, taking the vocabulary from 26 to
  63: loyal, playful, anxious, friendly, smart, grumpy, cuddly, chewer, escape
  artist, water-loving, digger, polite, jealous, observant, graceful, clumsy,
  stoic, territorial, mischievous, optimistic, shy, competitive, routine-bound,
  hoarder, picky, snorer, slobbery, tidy, forgiving, impatient, charming,
  resourceful, sunbather, early riser, night owl, climber and people-watcher.
  Each carries synonyms, so "houdini" finds Escape artist and "counter surfer"
  finds Climber. They are wired into the jobs as bonus traits and into the
  breed groups, so they change answers rather than just filling the board.
- **A collapsed bubble board.** Sixty-three bubbles is a wall, so the quiz
  shows the twenty-four most relevant — breed-typical first — behind a "show
  more".

### Changed

- **The job quiz no longer shows lifespan ranges** in its breed picker. A life
  expectancy sitting next to a joke about careers was just confusing, and the
  tab has nothing to do with the health models.
- **The job loading bar now takes six seconds** rather than two, so the joke
  captions have time to land. Skip is still one click.

## [2.1.1] — 2026-12-04

### Changed

- **Redrew the job mascot.** The dog is no longer assembled from circles and
  ellipses. It is a side-profile cartoon with a hand-tuned silhouette, a
  forechest break so the neck reads short, filled tufted tails instead of
  stroked tubes, and the interior line work — shoulder, haunch, cheek, toes —
  that separates a drawing from a flat shape. Coats are richer, every picture
  has a floor band and a contact shadow so the dog stands on something, and
  each job gets a faint scene behind it: brickwork and a spotlight for the
  comedian, mountains for search and rescue, shelves for the librarian, a moon
  for the night shift.
- **Headgear now sits between the two ears** rather than over both, so a cap
  no longer swallows the near ear, and brimmed hats were lifted clear of the
  brow.
- **Props are larger** and better placed against the dog.

## [2.1.0] — 2026-12-02

A third tab, purely for fun, and firewalled from everything that makes a claim
about a real dog.

### Added

- **A "Dog job" tab.** Reachable from the masthead or directly at `#job`.
  It answers one question — *what job would your dog have in the human world?*
  — from their breed (up to three, for a mix) and up to five personality
  traits. Traits can be tapped as bubbles or typed; anything typed is matched
  to the nearest trait we know, and kept verbatim if it matches nothing. The
  bubbles reorder themselves so the traits typical of the chosen breed come
  first.
- **Fifteen jobs**, each with its own field, pitch, reasoning and day in the
  life: Operations Manager, Detective, Head of Security, Startup Founder,
  Executive Assistant, Camp Counsellor, Mattress Tester, Stand-Up Comedian,
  Search & Rescue Lead, Night Watchman, Food Critic, Therapist, Demolition
  Contractor, Librarian and Motivational Speaker. Every one is reachable —
  there is a test that proves it.
- **A drawn mascot for every result.** A flat, heavy-outline cartoon dog in
  side profile, assembled from the breed — silhouette and muzzle length, ear
  shape, coat colours, markings and tail — and dressed by the job, with its
  own headgear, uniform and prop. 247 breeds times 15 jobs is far too many
  pictures to draw, so the mascot is procedural: every combination renders,
  and nothing is fetched at runtime.
- **A written verdict**, composed locally in three paragraphs: the ruling and
  why that job, the traits and breed that decided it, and what the working day
  looks like. Two runners-up are listed underneath.

### Notes

- The job tab is a joke and says so. It shares the breed catalogue and nothing
  else: no part of it feeds the age, lifespan or health models, and no part of
  those models feeds it.
- No network calls, no API keys, no generated content at runtime. The quiz is
  deterministic — the same dog and the same traits always get the same job.

## [2.0.0] — 2026-10-18

Barkday 2.0: a second, in-depth version of the calculator alongside the first,
and the whole thing branded for what it is — the world's best dog age calculator.
The classic calculator is unchanged and preserved on the `baseline` branch.

### Added

- **A 2.0 tab.** Reachable from the masthead or directly at `#2.0`. Same
  two-column layout, same essentials up front, and the in-depth questions
  folded into groups by subject: their story (origin, age when they joined
  you, when they came home), food and water (food type, grain-free or
  legume-heavy, meals a day, treats, how they get their water, raised bowls),
  daily life (what the exercise looks like, mental enrichment, sleep, time
  alone), mind and company (fear, training approach, other dogs, children),
  health and prevention (vaccines, parasites, microchip, weight trend,
  mobility, known conditions, recent signs, supplements), home and safety
  (climate, smoke, lawn chemicals, the car) and being ready (insurance or
  savings, the emergency vet). Everything optional.
- **An in-depth report**, assembled offline from a library of ~185
  research-backed insights, each gated on the answers and each citing a real
  source with its evidence strength shown: a warm opening note worded for
  this dog; the top six proactive moves, ranked and priced in years where the
  lifespan model can price them; what's going well; what to know now; a
  twelve-month calendar; the detail by topic; questions for the next vet
  visit; brand-free gear; the breed-health panel; the numbers, folded; and
  the sources that report drew on. Phrasing varies deterministically between
  dogs, so no two reports read alike and the same dog always gets the same
  words. New `calculateDeep` and `composeDeepReport` engine exports, with a
  `DeepProfile` that extends the 1.0 profile.
- **A printable report.** One button lays the report out as a single-column
  document; the browser's print dialog saves it as a PDF.
- **One new lifespan factor — the only 2.0 question that moves the number.**
  Marked fear or anxiety docks 0.5 years of expected lifespan, after Dreschel
  (2010), owner-reported and retrospective, so low confidence; it is priced
  as a recommendation like the other levers. Every other new question changes
  the advice, not the arithmetic, and the methodology says so.
- **A verified sources registry** (`src/core/v2/sources.ts`): ~60 references
  behind the 2.0 advice, each with a full citation, and a URL only where it
  could be verified. The type system refuses an insight that cites a key that
  isn't there; a test refuses one that cites nothing.
- The shared voice helper now conjugates properly ("has", "does", "carries")
  and offers sentence-initial pronoun forms.

### Changed

- **Branding.** The masthead, page title and metadata now say what the thing
  is: the world's best dog age calculator, in two versions.
- The 1.0 form's essentials and body-condition blocks are exported as
  components so 2.0 reuses them verbatim rather than copying them; the
  classic form's markup is unchanged.

### Baseline

- The calculator exactly as it was before 2.0 is preserved as the `baseline`
  branch at commit `f1928a3`. The README documents how to roll back to it.

## [0.3.0] — 2026-07-19

Polish, warmth and helpfulness, without adding weight to the form.

### Added

- **A warm, personal note.** Right under the number, the results now open with
  "A note about {name}" — a short, personalised message framed around making the
  most of the time you have together, not counting down. It reads the dog's life
  stage, health and profile and speaks to it kindly and specifically, with
  "ways to make the most of this stage together" (from first-adventures-and-photos
  for a puppy to comfort, presence and small joys for a geriatric dog — including
  touches drawn from the breed's own health notes). It is composed **entirely in
  the browser** from the structured result — nothing is sent anywhere, nothing is
  invented — so it stays private, free and honest. New `composeDogReport` export.
  The "time remaining" tile is reframed as "time likely ahead", gently.
- **Helpful gear suggestions.** A new "Gear that tends to help" section suggests
  generic product *categories* tied to what the model actually found for this dog
  — a kitchen scale and weight-management food for an overweight dog, a Y-front
  harness and cooling mat for a flat face, a slow-feeder for a bloat-prone breed,
  an orthopaedic bed and ramp for a senior. It is deliberately **brand-free and
  link-free, with nothing sponsored** — naming brands or carrying affiliate links
  would trade the project's credibility for pennies. Health-driven items are
  gated on the concern mattering at the dog's current age, so a young dog isn't
  sold senior gear. New `buildProductSuggestions` export and
  `DogAgeResult.productSuggestions`.
- **A feedback link** in the footer, pointing at GitHub issues for corrections
  and suggestions.

### Changed

- **The form leads with the essentials and folds the rest away.** Only name, age,
  breed/mix, weight and body condition show by default; sex, neuter, activity,
  diet, dental, vet care, environment and smoke now live behind an "Advanced
  options" disclosure — so the default form asks five things, not twelve, without
  losing any of the modelling for those who want it.
- **Pounds are written "lbs"** everywhere they're shown (the internal unit value
  is unchanged).

## [0.2.0] — 2026-07-19

A "sharper" release: a more accurate age from a new criterion, and a far more
robust breed-health picture — both built to the project's existing standard that
every number is traceable and nothing overlapping gets counted twice.

### Added

- **Neuter-timing criterion.** A new optional input — was the dog neutered before
  a year old? — refines the neuter factor for large and giant breeds, per Hart et
  al. (2020), who found early neutering raises joint-disorder and some cancer risk
  in bigger dogs. It reaches the headline age through the same expected-lifespan
  channel as every other factor. Because Hart reported disorder *rates* rather
  than lifespan *years*, the translation is documented as this project's own
  derivation and ships **low confidence**; it stays a single net-positive factor
  rather than a bonus plus a separate penalty, so it can't be double-counted.
  Small breeds, where the evidence shows no such effect, are unaffected.
- **A robust breed-health system.** Every recognised breed now gets a health
  report instead of a flat list of terms:
  - A catalogue of ~66 well-established canine conditions, referenced to the Merck
    Veterinary Manual and the veterinary specialty colleges, each with the signs
    to watch for, its severity and urgency, its typical age of onset, and what
    genuinely helps.
  - Each breed's documented risks are matched to the catalogue (~91% of the
    corpus) and enriched — the breed's own wording is always preserved verbatim;
    a match only adds detail. The catalogue never invents a predisposition.
  - **Life-stage-aware prioritisation:** concerns are flagged for what matters
    around the dog's current age — developmental problems for a puppy, cancers and
    cognitive change for a senior, and emergencies like bloat at any age.
  - **Body-system grouping** and **profile cross-referenced callouts**: feeding
    guidance for a deep-chested bloat-prone breed, airway and heat guidance for a
    flat face, an anaesthetic-sensitivity flag for sighthounds, and joint
    monitoring for a large breed neutered early.
- **Known mixed breeds.** A "mixed breed" checkbox lets you enter up to three
  component breeds with percentages. The engine blends their observed size and
  lifespan baselines by fraction and pools their documented health risks into one
  report — using the composition you supplied, with *no* mutt bonus or crossbreed
  penalty added (the "mutts are healthier" claim has no honest answer; blending a
  known composition is a separate question that does). New
  `DogProfile.breedComposition` input and `blendBreeds` engine export.
- **Ideal-weight hint.** As you enter a weight, the form shows the typical range
  for the selected breed (or the blended range for a mix), so the number has a
  reference point.
- New engine exports: `buildBreedHealth`, `matchCondition`, `CONDITION_CATALOG`,
  and the supporting types (`BreedHealthReport`, `HealthConcern`, `ConditionInfo`,
  `HealthCallout`, `BodySystem`, `ConditionSeverity`, `OnsetStage`).
- New `DogProfile.neuterAgeMonths` input and `DogAgeResult.breedHealth` output.

### Changed

- The breed panel in the UI is now a richer, personalised health section with
  severity indicators, expandable per-condition detail, and life-stage priorities
  — accessible in both light and dark themes, severity conveyed by label and shape
  rather than colour alone.
- **Body condition score** is now self-explanatory: an up-front instruction on how
  to assess it, the 4–5 ideal target marked on the control, and "too thin / ideal
  / overweight" anchors under the scale.
- **Weight defaults to pounds.**
- Documentation: `docs/METHODOLOGY.md` gains sections on neuter timing and the
  breed-health system, and clarifies that a *known mix's composition* is blended
  even though the crossbreed *bonus* is still deliberately not modelled; the
  README describes all of it.

### Tested

- New suites for the condition catalogue's integrity and clinical-field
  completeness, the matcher's specificity and corpus match rate, life-stage-aware
  prioritisation, profile callouts, neuter-timing behaviour, and the end-to-end
  wiring. The suite grew from 139 to 170 tests; the engine remains pure and
  dependency-free.

## [0.1.0]

Initial release: the four-model comparison, the size- and lifespan-personalised
headline estimate, saturating lifespan modifiers, AAHA life stages, 247 breeds,
and the calculator UI.
