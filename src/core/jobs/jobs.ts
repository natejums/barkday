/**
 * The job catalogue.
 *
 * Fifteen to start. Each one is written so that the *required* traits read like
 * an actual job description for a dog, which is where most of the comedy lives:
 * the joke is that the dog was always qualified and nobody filed the paperwork.
 */

import type { SizeClass } from '../types'

export interface Job {
  id: string
  title: string
  /** The industry line printed under the title. */
  field: string
  /** The core of the role. Matching these scores highest. */
  requiredTraits: readonly string[]
  /** Helpful, not essential. */
  bonusTraits: readonly string[]
  /** Size classes that fit the role particularly well. */
  sizeBias?: readonly SizeClass[]
  /** One line under the title. */
  pitch: string
  /** The opening paragraph: what the job is, and why a dog like this gets it. */
  why: string
  /** The closing paragraph: the bit, played out. */
  dayInTheLife: string
}

export const JOBS: readonly Job[] = [
  {
    id: 'operations-manager',
    title: 'Operations Manager',
    field: 'Logistics & Operations',
    requiredTraits: ['focused', 'bossy', 'tireless'],
    bonusTraits: ['vigilant', 'quick', 'eager-to-please', 'routine-bound', 'observant'],
    pitch: 'Nobody asked them to run this household. They run it anyway.',
    why: 'Operations is the art of deciding where everyone should be and then making that happen without appearing to have done anything. It wants someone who notices when one person leaves the group, who has strong feelings about timing, and who simply cannot watch a process be done badly. That is not a management style you can teach. It arrives fully formed, usually before breakfast.',
    dayInTheLife: '09:00, conduct a headcount. 09:04, conduct it again because someone moved. 11:00, escort each family member to a location of your choosing. 15:00, stand in the exact centre of the kitchen so that all routes through it must be negotiated with you. 18:00, dinner, which you have been reminding everyone about since 16:30.',
  },
  {
    id: 'detective',
    title: 'Detective',
    field: 'Criminal Investigation',
    requiredTraits: ['scent-driven', 'nosey', 'patient'],
    bonusTraits: ['independent', 'suspicious', 'stubborn', 'observant', 'smart'],
    pitch: 'The case was closed in four minutes. By the nose.',
    why: 'Detective work is ninety per cent refusing to move on from something everyone else has let go of. It needs a nose that files its own reports, a willingness to stand very still in one spot for a length of time other people find unreasonable, and an instinct that the interesting thing is always inside the bag. The badge is a formality.',
    dayInTheLife: 'A tip comes in from the bins. You follow it. The trail goes cold at the fence, then warm again by the shed, and by lunch you have reconstructed the movements of every animal to cross this garden in the last forty-eight hours. You will not be sharing your methods. You will, however, be deeply offended if anyone tries to leave before you have finished.',
  },
  {
    id: 'head-of-security',
    title: 'Head of Security',
    field: 'Corporate Security',
    requiredTraits: ['vigilant', 'suspicious', 'brave'],
    bonusTraits: ['strong', 'bold', 'vocal', 'territorial', 'loyal'],
    sizeBias: ['large', 'giant'],
    pitch: 'Unpaid. Unsleeping. Unimpressed by your visitors.',
    why: 'This role is for someone who has never been off duty, has a list of people they do not trust, and has made it clear that the list is not under review. The job does not require aggression — the best ones never need it. It requires presence: the quiet, structural certainty that nothing is getting past this door without being looked at properly first.',
    dayInTheLife: 'Perimeter check at dawn. A second perimeter check, because the first one was hours ago. One (1) delivery driver processed through security with a thoroughness they will remember. The afternoon is spent in the hallway, positioned so that both the front door and the people you are protecting are in view, which is not a coincidence and never has been.',
  },
  {
    id: 'startup-founder',
    title: 'Startup Founder',
    field: 'Technology',
    requiredTraits: ['bold', 'stubborn', 'chaotic'],
    bonusTraits: ['dramatic', 'quick', 'vocal', 'resourceful', 'competitive'],
    pitch: 'Has a vision. The vision is bad. They are doing it anyway.',
    why: 'Founding something requires an unshakeable belief that you are right, held in the face of mounting evidence and at least one person saying "no" in a firm voice. It needs someone who moves first and reads the room never, who treats a closed door as an unsolved problem, and whose response to being told something is impossible is to attempt it immediately and loudly.',
    dayInTheLife: 'Pivot at 10am. The old plan is dead; nobody is to speak of it. By noon the new plan has also been abandoned in favour of something found under the sofa. Investors — you, holding a snack — are told that traction is excellent. The quarter ends with no revenue, one destroyed cushion and a company culture that can only be described as "a lot".',
  },
  {
    id: 'executive-assistant',
    title: 'Executive Assistant',
    field: 'Administration',
    requiredTraits: ['velcro', 'eager-to-please', 'focused'],
    bonusTraits: ['patient', 'sensitive', 'quick', 'polite', 'routine-bound'],
    pitch: 'Knows your calendar better than you. Is also in the bathroom with you.',
    why: 'The best assistants are not merely organised; they are *present*, to a degree that occasionally raises questions. This one anticipates the meeting before it is scheduled, appears at your side before you have finished standing up, and has an uncanny instinct for which of the two doors you are about to walk through. Boundaries are, admittedly, a growth area.',
    dayInTheLife: 'Shadow the principal from room to room, maintaining a professional distance of zero. Attend every call. Attend the bathroom. At 14:00, when the principal reaches for their coat, be already at the door, because you heard the specific sound the coat makes and have been preparing for this since 09:00.',
  },
  {
    id: 'camp-counsellor',
    title: 'Camp Counsellor',
    field: 'Recreation & Youth Services',
    requiredTraits: ['eager-to-please', 'tireless', 'gentle'],
    bonusTraits: ['clownish', 'brave', 'patient', 'playful', 'friendly'],
    pitch: 'Loves the kids. Loves the lake. Loves the whistle a bit too much.',
    why: 'Running a camp means being the most enthusiastic person present for eleven consecutive hours while also being the safest pair of hands in the building. It wants boundless fuel, a complete inability to be bored by the same game forty times, and the soft judgement to be gentle with whoever is smallest. The sunburn is part of it.',
    dayInTheLife: 'Morning swim, in which you are both lifeguard and primary hazard. A nature walk where you identify every smell and none of the plants. Afternoon: the same ball thrown by the same child for ninety minutes, greeted each time with the astonishment of a first encounter. You will sleep like a felled tree and be up at six.',
  },
  {
    id: 'mattress-tester',
    title: 'Professional Mattress Tester',
    field: 'Product Research & Development',
    requiredTraits: ['lazy', 'dignified', 'gentle'],
    bonusTraits: ['patient', 'aloof', 'sensitive', 'snorer', 'sunbather'],
    pitch: 'An expert in the field of lying down. Peer-reviewed.',
    why: 'This is a serious discipline and it is a mistake to treat it as idleness. The work demands a connoisseur\'s instinct for surfaces: which cushion holds the warmth, which patch of floor catches the eleven-o-clock sun, which sofa gives in exactly the right way. The successful candidate has already tested every soft furnishing you own and has, quietly, ranked them.',
    dayInTheLife: '07:00, preliminary assessment of the bed, conducted from inside the bed. 10:00, relocate to the sunbeam for comparative analysis. 13:00, the sofa trial, which runs long. 16:00, return to the bed with findings. Published conclusion: the bed. It was always going to be the bed. The research was a formality but the research was thorough.',
  },
  {
    id: 'stand-up-comedian',
    title: 'Stand-up Comedian',
    field: 'Entertainment',
    requiredTraits: ['clownish', 'dramatic', 'vocal'],
    bonusTraits: ['bold', 'food-motivated', 'chaotic', 'mischievous', 'charming'],
    pitch: 'Will do anything for a laugh. Has. Repeatedly.',
    why: 'Comedy is timing plus a complete absence of shame, and this one has an abundance of the second thing. The act was workshopped in a kitchen in front of a tough crowd of one, and the material — falling over deliberately, the noise, the face — has been refined over years into something genuinely unkillable. They know which bit kills. They will do that bit until it stops killing, and then a few more times.',
    dayInTheLife: 'Open with the big physical gag, the one that has never once failed. Work the room, by which we mean lie upside down in the middle of it until acknowledged. A heckler (the postman) is dealt with at volume. Close on the reliable closer: the look. The crowd — your person, again — gives it up every time, which is why you have never had to write new material.',
  },
  {
    id: 'search-and-rescue',
    title: 'Search & Rescue Lead',
    field: 'Emergency Services',
    requiredTraits: ['scent-driven', 'brave', 'tireless'],
    bonusTraits: ['focused', 'strong', 'eager-to-please', 'water-loving', 'stoic'],
    pitch: 'Goes in when everyone else is coming out.',
    why: 'This is the job where the nose becomes a public service. It wants stamina that outlasts the weather, nerve that holds when the ground is bad, and the particular kind of drive that treats a missing thing as personally unacceptable. The training is long and most candidates wash out. This one would do it for free, which is fortunate, because the pay is biscuits.',
    dayInTheLife: 'The call comes at an inconvenient hour, as they do. Grid search in the rain. Hours of nothing, worked with total seriousness, because this is what the nothing hours are for. Then the change in the air, the hard turn left, and the find. You are praised extensively and understand roughly none of it, except the tone, which you understand completely.',
  },
  {
    id: 'night-watchman',
    title: 'Night Watchman',
    field: 'Facilities Management',
    requiredTraits: ['vigilant', 'vocal', 'independent'],
    bonusTraits: ['suspicious', 'aloof', 'brave', 'people-watcher', 'night-owl'],
    pitch: 'Something moved outside at 3am. It has been reported.',
    why: 'Nights are their own profession. It takes somebody content with their own company, alert through the quiet hours, and willing to escalate immediately and at volume when something is not right. The role is largely uneventful, which the post-holder interprets not as boredom but as evidence that the system is working, mainly because of them.',
    dayInTheLife: 'Sleep, strategically, through the entirety of the day shift. 23:00, assume the post by the window. 01:00, a leaf. Investigated. 03:00, a genuine incident — a fox, a bin, an outrage — reported in full, repeatedly, to a household that does not appear to grasp the seriousness. 06:00, hand over to the day staff. They have no idea what you prevented.',
  },
  {
    id: 'food-critic',
    title: 'Food Critic',
    field: 'Journalism',
    requiredTraits: ['food-motivated', 'dignified', 'nosey'],
    bonusTraits: ['dramatic', 'patient', 'stubborn', 'picky', 'slobbery'],
    pitch: 'Reviews every meal. The reviews are not kind.',
    why: 'A critic needs a refined palate and the confidence to be publicly disappointed. This one has both, plus an investigative streak that takes them into the kitchen the instant a cupboard opens. They can identify the contents of a bag from across a room. They have opinions about the new food. The opinions have been expressed by standing over the bowl and looking up at you.',
    dayInTheLife: 'Breakfast: filed under "adequate", eaten in eleven seconds, no stars. Mid-morning, an unannounced inspection of the counter. Lunch is reviewed from beneath the table with sustained, silent pressure on the diner. The evening meal arrives and is received with the enthusiasm of a first-time guest, because the palate is refined but the memory is mercifully short.',
  },
  {
    id: 'therapist',
    title: 'Therapist',
    field: 'Mental Health',
    requiredTraits: ['gentle', 'sensitive', 'patient'],
    bonusTraits: ['velcro', 'eager-to-please', 'dignified', 'forgiving', 'cuddly'],
    pitch: 'Says nothing. Somehow that is the thing that helps.',
    why: 'The work is listening, and this one is extraordinary at it. They read the room before anyone has spoken, find the person in it who is having the worst day, and go and sit with them — no advice, no fixing, no attempt to make it lighter than it is. They simply stay. It is the oldest technique in the profession and nobody has improved on it.',
    dayInTheLife: 'The first session begins the moment someone sits down heavily on the sofa. Treatment consists of arriving, leaning a warm weight against the client\'s leg, and remaining there. No notes are taken. No breakthrough is announced. The client, an hour later, reports feeling inexplicably better and credits their own resilience. You let them have it.',
  },
  {
    id: 'demolition-contractor',
    title: 'Demolition Contractor',
    field: 'Construction',
    requiredTraits: ['chaotic', 'strong', 'bold'],
    bonusTraits: ['tireless', 'stubborn', 'quick', 'digger', 'chewer'],
    pitch: 'The structure is down. Nobody asked for the structure to come down.',
    why: 'Demolition is a specialism and should not be confused with mere mess. It requires power, commitment, and a complete absence of hesitation about whether the thing should come apart. The successful candidate surveys a room, identifies its single most load-bearing cushion, and removes it from service in under a minute. Permits were not sought. Permits are not the culture here.',
    dayInTheLife: 'Site assessment, conducted at speed and with the whole body. The sofa cushion is taken down first, as planned. An unscheduled second phase begins involving a cardboard box, which did not survive. You are discovered in the middle of the result, visibly proud, wearing part of it. The debrief goes badly. The work, however, speaks for itself.',
  },
  {
    id: 'librarian',
    title: 'Librarian',
    field: 'Information Science',
    requiredTraits: ['dignified', 'aloof', 'patient'],
    bonusTraits: ['focused', 'sensitive', 'independent', 'tidy', 'observant'],
    pitch: 'Quiet. Composed. Judging you slightly, with cause.',
    why: 'Libraries are run by people who value calm and are prepared to enforce it. This one keeps their own counsel, chooses their company carefully, and has an air of having read more than you. They are not unfriendly — they are selective, which is different, and they will warm to you entirely on their own schedule once you have proven you can be quiet for a sustained period.',
    dayInTheLife: 'Open up. Take your position where the room can be observed without you being directly involved in it. Someone is too loud; the matter is settled with a single, level look. The afternoon passes agreeably in a sunbeam near the reference section. At closing you accept exactly one episode of affection, on your terms, and then the library is shut.',
  },
  {
    id: 'motivational-speaker',
    title: 'Motivational Speaker',
    field: 'Coaching & Events',
    requiredTraits: ['vocal', 'dramatic', 'tireless'],
    bonusTraits: ['bossy', 'brave', 'clownish', 'optimistic', 'charming'],
    pitch: 'The message is simple, loud, and repeated until you believe it.',
    why: 'This is a career for somebody with limitless energy, no fear of a crowd, and total conviction in a message that does not, under examination, contain much. What it lacks in content it makes up in delivery: the volume, the eye contact, the sheer refusal to let the room stay flat. By minute four everybody is standing up. Nobody is sure why. That is the gift.',
    dayInTheLife: 'Take the stage at 06:45, unbooked, to an audience still in bed. Deliver the keynote — it is one note, held. Work the aisles. Get the whole house on its feet, mostly to make it stop. Afternoon breakout session: the same material, same energy, outside, at the fence, to a neighbour who did not register for this event.',
  },
]

export const JOB_BY_ID: Readonly<Record<string, Job>> = Object.fromEntries(
  JOBS.map((job) => [job.id, job]),
)
