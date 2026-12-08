import { useId } from 'react'
import type { Breed } from '../../core'
import { artFor } from './jobArt'

/**
 * A cartoon dog in side profile, assembled rather than drawn.
 *
 * 247 breeds times 15 jobs is far too many pictures to draw by hand, so the
 * mascot is procedural: the silhouette, muzzle length, ear shape, coat
 * colours, markings and tail come from the breed, and the uniform, headgear
 * and props come from the job. Every combination renders, nothing is fetched,
 * and the whole thing is a sticker on its own backdrop so it reads the same in
 * light and dark themes.
 *
 * The style is flat: heavy ink outline, solid fills, no gradients — plus the
 * interior line work (shoulder, haunch, cheek, toes) that separates a drawing
 * from a silhouette, and a floor band and contact shadow so the dog stands on
 * something instead of floating.
 */

const INK = '#241C18'

/** Everything is drawn in one coordinate space so the job art can line up. */
export const VIEWBOX = { w: 400, h: 300 }

type EarType = 'prick' | 'floppy' | 'rose' | 'button'
type MuzzleType = 'short' | 'medium' | 'long'
type TailType = 'plume' | 'curl' | 'straight' | 'stub'
type Marking = 'saddle' | 'solid' | 'spots'

/* ------------------------------------------------------------------ *
 * Silhouettes
 *
 * Three hand-tuned outlines rather than one path warped by a parameter:
 * a muzzle that slides along a shared curve goes wrong at the extremes,
 * and there are only three lengths to draw. Each carries the forechest
 * break that stops the throat reading as one long diagonal.
 * ------------------------------------------------------------------ */

/**
 * The silhouette splits into a head and a body. The head varies by muzzle
 * length, the body by pose, and both meet at the same two points — so three
 * muzzles times two poses needs five pieces rather than six whole outlines,
 * and a new pose never has to redraw a face.
 */
const HEAD_TOP: Readonly<Record<MuzzleType, string>> = {
  medium:
    'M58 96 C58 84 68 79 82 79 C90 79 95 78 100 76 ' +
    'C104 58 116 44 136 40 C160 36 180 48 186 68 C191 86 195 100 204 112',
  long:
    'M44 98 C44 86 54 81 70 81 C80 81 88 80 96 77 ' +
    'C101 58 114 44 134 40 C158 36 178 48 185 68 C190 86 194 100 203 112',
  short:
    'M86 94 C86 84 92 78 104 77 ' +
    'C108 58 119 44 138 40 C162 36 181 48 187 68 C192 86 196 100 204 112',
}

const HEAD_BOTTOM: Readonly<Record<MuzzleType, string>> = {
  medium:
    'C171 148 166 141 156 138 C150 136 146 136 140 135 ' +
    'C124 133 108 134 98 131 C86 128 78 123 72 117 C63 110 57 102 58 96 Z',
  long:
    'C170 148 165 141 155 138 C149 136 143 136 136 135 ' +
    'C118 133 98 135 86 132 C72 129 60 124 52 118 C44 111 42 104 44 98 Z',
  short:
    'C171 148 166 141 156 138 C150 136 146 136 140 134 ' +
    'C126 132 112 130 102 126 C92 121 86 108 86 94 Z',
}

type PoseId = 'stand' | 'sit'

interface Pose {
  /** Torso outline, from the withers round to the throat. */
  body: string
  saddle: string
  belly: string
  shadow: string
  highlight: string
  spots: readonly { cx: number; cy: number; rx: number; ry: number }[]
  farLegs: readonly string[]
  nearLegs: readonly string[]
  /** Drawn in coat colour over the near legs — a seated haunch and foot. */
  seatedFoot?: string
  tails: Readonly<Record<TailType, string>>
  /** Ink line work: cheek, toes. */
  lines: readonly string[]
  /** Lines that cross a dark marking, so they are drawn in coat colour. */
  coatLines: readonly string[]
}

const POSES: Readonly<Record<PoseId, Pose>> = {
  stand: {
    body:
      'C212 121 228 117 248 115 C280 112 310 121 326 138 ' +
      'C338 151 342 167 338 185 C335 197 326 203 314 205 ' +
      'C290 209 250 209 222 205 C206 203 190 197 181 185 ' +
      'C172 177 167 167 169 157',
    saddle:
      'M202 108 C232 108 274 112 300 126 C326 140 338 162 334 184 ' +
      'C331 198 316 206 298 210 C274 215 248 213 230 209 ' +
      'C226 176 212 134 202 108 Z',
    belly: 'M162 152 C176 174 198 190 226 198 C246 203 270 205 292 206 L292 220 L156 220 Z',
    shadow: 'M150 146 C158 170 176 190 202 201 C242 218 300 220 346 206 L346 244 L140 244 Z',
    highlight:
      'M102 62 C128 40 168 42 189 68 C197 83 201 97 207 109 ' +
      'C242 103 298 113 330 138 C302 125 262 119 228 123 ' +
      'C206 125 194 119 186 105 C178 89 169 70 151 61 C136 53 117 55 102 62 Z',
    spots: [
      { cx: 252, cy: 142, rx: 34, ry: 28 },
      { cx: 314, cy: 178, rx: 26, ry: 22 },
      { cx: 198, cy: 122, rx: 18, ry: 16 },
      { cx: 146, cy: 58, rx: 22, ry: 18 },
    ],
    farLegs: [
      'M178 174 C192 172 199 184 197 202 C195 224 193 246 193 256 C193 262 195 264 200 265 C205 266 207 269 207 273 C207 278 203 280 196 280 L177 280 C170 280 167 278 167 273 C167 269 169 266 173 265 C177 264 179 262 179 256 C179 242 176 220 174 202 C172 184 173 176 178 174 Z',
      'M274 160 C294 166 302 190 296 212 C292 228 288 242 288 252 C288 259 290 262 294 263 C298 264 300 267 300 271 C300 276 296 278 289 278 L272 278 C265 278 262 276 262 271 C262 267 264 264 268 263 C272 262 274 259 274 252 C274 240 276 226 280 212 C284 196 282 178 270 168 Z',
    ],
    nearLegs: [
      'M198 178 C214 176 222 188 220 206 C218 230 215 252 215 262 C215 268 217 270 222 271 C227 272 229 275 229 279 C229 284 225 286 218 286 L198 286 C191 286 188 284 188 279 C188 275 190 272 194 271 C198 270 200 268 200 262 C200 248 197 226 195 206 C193 188 193 180 198 178 Z',
      'M294 166 C316 172 324 196 318 218 C314 234 310 248 310 258 C310 265 312 268 316 269 C320 270 322 273 322 277 C322 282 318 284 311 284 L293 284 C286 284 283 282 283 277 C283 273 285 270 289 269 C293 268 295 265 295 258 C295 246 297 232 301 218 C305 202 303 184 290 174 Z',
    ],
    tails: {
      plume:
        'M328 148 C350 146 368 164 371 190 C374 214 364 236 350 250 ' +
        'C345 243 344 236 347 229 C341 237 333 241 326 239 ' +
        'C332 232 334 225 331 219 C339 209 344 196 342 182 C340 167 334 156 324 152 Z',
      straight:
        'M330 152 C352 158 370 176 378 200 C382 212 382 222 379 230 ' +
        'C373 228 369 224 367 218 C364 226 359 230 353 230 ' +
        'C356 223 356 217 353 212 C348 196 340 180 324 170 Z',
      curl:
        'M328 150 C352 138 376 150 376 172 C376 192 358 202 344 194 ' +
        'C349 188 350 182 347 177 C354 174 356 168 353 163 C346 156 336 154 326 156 Z',
      stub:
        'M328 152 C344 144 356 148 358 160 C359 170 352 176 344 174 ' +
        'C347 169 347 164 344 161 C340 157 334 155 328 157 Z',
    },
    lines: ['M210 278 L210 286', 'M187 272 L187 279', 'M304 276 L304 284', 'M281 270 L281 277'],
    coatLines: ['M302 138 C318 154 324 174 316 194'],
  },

  sit: {
    body:
      'C214 120 232 118 252 124 C288 134 314 160 324 192 ' +
      'C332 218 332 246 320 264 C311 277 292 282 274 276 ' +
      'C260 271 252 259 246 244 C238 226 228 210 214 200 ' +
      'C203 192 190 190 181 183 C172 175 167 166 169 157',
    saddle:
      'M208 112 C246 120 290 142 310 176 C326 204 330 234 322 254 ' +
      'C308 236 292 206 274 182 C254 154 230 130 208 112 Z',
    belly: 'M162 152 C176 174 196 192 216 204 C232 214 244 232 250 248 L250 266 L156 266 Z',
    shadow: 'M150 146 C158 170 176 190 202 201 C236 220 262 244 272 272 L140 272 Z',
    highlight:
      'M102 62 C128 40 168 42 189 68 C197 83 201 97 207 109 ' +
      'C244 110 292 136 312 170 C288 142 252 124 226 124 ' +
      'C206 124 194 119 186 105 C178 89 169 70 151 61 C136 53 117 55 102 62 Z',
    spots: [
      { cx: 268, cy: 180, rx: 32, ry: 28 },
      { cx: 300, cy: 240, rx: 24, ry: 22 },
      { cx: 206, cy: 130, rx: 18, ry: 16 },
      { cx: 146, cy: 58, rx: 22, ry: 18 },
    ],
    farLegs: [
      'M178 174 C192 172 199 184 197 202 C195 224 193 246 193 256 C193 262 195 264 200 265 C205 266 207 269 207 273 C207 278 203 280 196 280 L177 280 C170 280 167 278 167 273 C167 269 169 266 173 265 C177 264 179 262 179 256 C179 242 176 220 174 202 C172 184 173 176 178 174 Z',
    ],
    nearLegs: [
      'M198 178 C214 176 222 188 220 206 C218 230 215 252 215 262 C215 268 217 270 222 271 C227 272 229 275 229 279 C229 284 225 286 218 286 L198 286 C191 286 188 284 188 279 C188 275 190 272 194 271 C198 270 200 268 200 262 C200 248 197 226 195 206 C193 188 193 180 198 178 Z',
    ],
    seatedFoot:
      'M246 252 C262 250 282 256 292 266 C298 272 296 280 286 282 L252 282 C244 282 240 278 240 272 C240 264 242 256 246 252 Z',
    tails: {
      plume:
        'M322 236 C348 236 366 254 366 274 C366 288 356 296 344 294 ' +
        'C348 288 348 282 345 278 C338 284 330 285 324 282 ' +
        'C329 276 330 270 327 265 C330 256 330 246 322 240 Z',
      straight:
        'M322 240 C348 248 364 266 368 286 C362 288 356 286 352 282 ' +
        'C350 288 344 292 338 290 C342 284 342 278 339 274 C336 262 330 250 318 244 Z',
      curl:
        'M320 232 C346 220 368 232 368 252 C368 270 352 280 338 272 ' +
        'C343 266 344 260 341 255 C348 252 350 246 347 241 C340 234 330 232 320 238 Z',
      stub:
        'M320 240 C336 232 348 236 350 248 C351 258 344 264 336 262 ' +
        'C339 257 339 252 336 249 C332 245 326 243 320 245 Z',
    },
    lines: [
      'M210 278 L210 286',
      'M187 272 L187 279',
      'M262 266 L262 282',
      'M278 268 L278 282',
    ],
    coatLines: ['M276 166 C300 186 310 220 300 250'],
  },
}

/**
 * Which jobs sit and which stand.
 *
 * Fifty identical standing dogs read as one drawing recoloured fifty times.
 * Desk work, watch-keeping and anything done indoors sits; physical and
 * outdoor work stays on its feet. The head is in the same place either way,
 * so headgear and faces need no per-pose adjustment.
 */
const SITTING_JOBS: ReadonlySet<string> = new Set([
  'head-of-security',
  'detective',
  'executive-assistant',
  'mattress-tester',
  'night-watchman',
  'food-critic',
  'therapist',
  'librarian',
  'journalist',
  'archivist',
  'sommelier',
  'air-traffic-controller',
  'safety-inspector',
  'massage-therapist',
  'mediator',
  'professor',
  'barista',
  'sleep-researcher',
  'antiques-dealer',
  'professional-organiser',
  'yoga-instructor',
  'weather-forecaster',
  'content-creator',
  'train-conductor',
  'estate-agent',
  'locksmith',
])

export function poseFor(jobId: string): PoseId {
  return SITTING_JOBS.has(jobId) ? 'sit' : 'stand'
}

interface FaceSpec {
  nose: string
  mouth: string
  eye: [number, number]
  brow: string
  cheek: string
}

const FACE: Readonly<Record<MuzzleType, FaceSpec>> = {
  medium: {
    nose: 'M58 96 C56 85 62 78 72 78 C81 78 86 86 84 95 Z',
    mouth: 'M72 114 C84 122 99 125 112 121',
    eye: [121, 73],
    brow: 'M101 58 C112 51 127 52 134 59',
    cheek: 'M114 96 C122 106 128 114 130 124',
  },
  long: {
    nose: 'M44 98 C42 87 48 80 58 80 C67 80 72 88 70 97 Z',
    mouth: 'M58 116 C72 124 88 127 102 123',
    eye: [119, 73],
    brow: 'M99 58 C110 51 125 52 132 59',
    cheek: 'M112 96 C120 106 126 114 128 124',
  },
  short: {
    nose: 'M86 92 C84 81 90 74 100 74 C109 74 114 82 112 91 Z',
    mouth: 'M94 110 C102 118 114 121 124 117',
    eye: [126, 71],
    brow: 'M108 56 C118 49 132 50 139 57',
    cheek: 'M120 94 C128 104 134 112 136 122',
  },
}

/* ------------------------------------------------------------------ *
 * Breed -> features
 * ------------------------------------------------------------------ */

const EAR_OVERRIDES: Readonly<Record<string, EarType>> = {
  'French Bulldog': 'prick',
  'Boston Terrier': 'prick',
  Chihuahua: 'prick',
  'Pembroke Welsh Corgi': 'prick',
  'Siberian Husky': 'prick',
  'German Shepherd Dog': 'prick',
  'Belgian Malinois': 'prick',
  Akita: 'prick',
  'Shiba Inu': 'prick',
  Samoyed: 'prick',
  Papillon: 'prick',
  Pomeranian: 'prick',
  'Australian Cattle Dog': 'prick',
  'Great Dane': 'floppy',
  Greyhound: 'rose',
  Whippet: 'rose',
  Bulldog: 'rose',
  Pug: 'button',
  'Border Collie': 'button',
}

const GROUP_EARS: Readonly<Record<string, EarType>> = {
  Herding: 'prick',
  Working: 'prick',
  Terrier: 'button',
  Hound: 'floppy',
  Sporting: 'floppy',
  Toy: 'floppy',
  'Non-Sporting': 'rose',
  'Mixed & Designer': 'floppy',
}

const TAIL_OVERRIDES: Readonly<Record<string, TailType>> = {
  'Siberian Husky': 'curl',
  Akita: 'curl',
  'Shiba Inu': 'curl',
  Samoyed: 'curl',
  Pug: 'curl',
  Pomeranian: 'curl',
  'Pembroke Welsh Corgi': 'stub',
  'Boston Terrier': 'stub',
  'French Bulldog': 'stub',
  Bulldog: 'stub',
  Rottweiler: 'stub',
  'Doberman Pinscher': 'stub',
  Greyhound: 'straight',
  Whippet: 'straight',
  'Labrador Retriever': 'straight',
}

interface Palette {
  coat: string
  dark: string
  light: string
  marking: Marking
}

/**
 * Coats for the breeds everybody can picture. Everything else gets a stable
 * colour from the name hash — nobody minds a lilac Löwchen.
 */
const COAT_OVERRIDES: Readonly<Record<string, Palette>> = {
  'German Shepherd Dog': { coat: '#B4722F', dark: '#3E2C22', light: '#DEB47A', marking: 'saddle' },
  'Belgian Malinois': { coat: '#C68A34', dark: '#45342A', light: '#E4BC84', marking: 'saddle' },
  Rottweiler: { coat: '#332D27', dark: '#201C18', light: '#A2691F', marking: 'saddle' },
  'Doberman Pinscher': { coat: '#332D27', dark: '#201C18', light: '#A2691F', marking: 'saddle' },
  'Bernese Mountain Dog': { coat: '#332D27', dark: '#201C18', light: '#F2E7D5', marking: 'saddle' },
  Beagle: { coat: '#CE8B3E', dark: '#42332A', light: '#F4EADA', marking: 'saddle' },
  'Border Collie': { coat: '#36302A', dark: '#262118', light: '#F6EEE0', marking: 'spots' },
  Dalmatian: { coat: '#F2ECE2', dark: '#36302A', light: '#FFFCF4', marking: 'spots' },
  'Siberian Husky': { coat: '#9E9D97', dark: '#45403A', light: '#FCF8F0', marking: 'spots' },
  'Golden Retriever': { coat: '#E0A63F', dark: '#B07C24', light: '#F6E4B8', marking: 'solid' },
  'Labrador Retriever': { coat: '#DCBB86', dark: '#AC8A56', light: '#F4E8D0', marking: 'solid' },
  'Poodle (Standard)': { coat: '#F0E9DD', dark: '#C6BBA8', light: '#FFFCF4', marking: 'solid' },
  Samoyed: { coat: '#F3EEE5', dark: '#CCC2B2', light: '#FFFFFB', marking: 'solid' },
  'Shiba Inu': { coat: '#D4762F', dark: '#9E4F1A', light: '#F8E9D4', marking: 'solid' },
  Pug: { coat: '#E0C28E', dark: '#36302A', light: '#F1E1C4', marking: 'solid' },
  'French Bulldog': { coat: '#9E9D97', dark: '#55514B', light: '#DAD7D0', marking: 'solid' },
  Greyhound: { coat: '#A8A79F', dark: '#696760', light: '#DCDAD3', marking: 'solid' },
  'Great Dane': { coat: '#A8A79F', dark: '#696760', light: '#DCDAD3', marking: 'spots' },
  Chihuahua: { coat: '#DCBB86', dark: '#A38146', light: '#F4E8D0', marking: 'solid' },
  Boxer: { coat: '#C87C32', dark: '#36302A', light: '#F4E8D0', marking: 'solid' },
  'Pembroke Welsh Corgi': { coat: '#D48C3C', dark: '#A2621A', light: '#F8EEDC', marking: 'solid' },
}

const COATS: readonly Palette[] = [
  { coat: '#CE8B3E', dark: '#8A5722', light: '#F1DEBD', marking: 'solid' },
  { coat: '#90612F', dark: '#5B3A1C', light: '#DBC09B', marking: 'solid' },
  { coat: '#453D35', dark: '#2A241E', light: '#B6AA98', marking: 'solid' },
  { coat: '#E6D8BE', dark: '#AE9E84', light: '#FAF3E5', marking: 'solid' },
  { coat: '#9E9D97', dark: '#65645E', light: '#D7D6D0', marking: 'solid' },
  { coat: '#DCBB86', dark: '#A18659', light: '#F4E4C8', marking: 'solid' },
  { coat: '#BC6232', dark: '#7D3818', light: '#E8C2A4', marking: 'solid' },
  { coat: '#BE9158', dark: '#825E33', light: '#EAD7B8', marking: 'saddle' },
]

function hash(value: string): number {
  let total = 0
  for (let i = 0; i < value.length; i += 1) total = (total * 31 + value.charCodeAt(i)) % 100000
  return total
}

export interface Features extends Palette {
  ear: EarType
  muzzle: MuzzleType
  tail: TailType
}

export function featuresFor(breed: Breed | undefined): Features {
  const fallback = COATS[0]!
  if (!breed) return { ...fallback, ear: 'floppy', muzzle: 'medium', tail: 'plume' }

  const ear = EAR_OVERRIDES[breed.name] ?? GROUP_EARS[breed.group] ?? 'floppy'
  const muzzle: MuzzleType = breed.brachycephalic
    ? 'short'
    : breed.group === 'Hound'
      ? 'long'
      : 'medium'
  const tail = TAIL_OVERRIDES[breed.name] ?? 'plume'
  const palette = COAT_OVERRIDES[breed.name] ?? COATS[hash(breed.name) % COATS.length]!
  return { ...palette, ear, muzzle, tail }
}

/* ------------------------------------------------------------------ *
 * Parts
 * ------------------------------------------------------------------ */

const EAR_SHAPES: Readonly<Record<EarType, { far: string; near: string; inner?: string }>> = {
  prick: {
    far: 'M160 48 C164 30 172 16 182 10 C191 24 193 44 189 64 Z',
    near: 'M126 50 C124 30 128 12 137 4 C147 16 153 36 153 58 Z',
    inner: 'M133 46 C132 30 134 20 139 14 C145 24 148 36 148 50 Z',
  },
  button: {
    far: 'M162 48 C170 32 182 26 190 30 C186 42 182 52 180 62 Z',
    near: 'M128 50 C128 32 136 18 148 16 C152 28 150 44 146 58 Z',
    inner: 'M132 44 C134 32 139 24 145 23 C147 32 145 42 142 50 Z',
  },
  rose: {
    far: 'M164 52 C176 44 188 46 192 56 C186 64 174 68 164 64 Z',
    near: 'M136 50 C148 40 162 42 166 52 C160 62 146 66 135 62 Z',
  },
  floppy: {
    far: 'M164 52 C182 52 192 68 190 92 C189 110 182 122 172 126 C162 118 158 92 159 68 Z',
    near: 'M130 48 C150 46 162 64 160 92 C159 112 152 126 141 130 C130 122 125 94 126 68 Z',
  },
}

/**
 * Ears render in two passes with the job's headgear drawn between them, so a
 * cap sits behind the near ear instead of swallowing it.
 */
function Ear({
  type,
  part,
  coat,
  dark,
}: {
  type: EarType
  part: 'far' | 'near'
  coat: string
  dark: string
}) {
  const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const }
  const shape = EAR_SHAPES[type]
  if (part === 'far') return <path d={shape.far} fill={dark} {...line} />
  return (
    <g>
      <path d={shape.near} fill={coat} {...line} />
      {shape.inner && <path d={shape.inner} fill="#C98A6A" stroke="none" />}
    </g>
  )
}

/* ------------------------------------------------------------------ *
 * The mascot
 * ------------------------------------------------------------------ */

interface Props {
  breed?: Breed | undefined
  jobId: string
  jobTitle: string
  /** Rendered pixel width. The drawing itself is resolution independent. */
  size?: number
  /** Lets the share card lift this exact drawing off the page. */
  svgRef?: React.Ref<SVGSVGElement>
}

export function DogMascot({ breed, jobId, jobTitle, size = 440, svgRef }: Props) {
  const art = artFor(jobId)
  const { ear, muzzle, tail, coat, dark, light, marking } = featuresFor(breed)
  const pose = POSES[poseFor(jobId)]
  const hull = `${HEAD_TOP[muzzle]} ${pose.body} ${HEAD_BOTTOM[muzzle]}`
  const face = FACE[muzzle]
  const uid = useId()
  const clipId = `${uid}-hull`
  const frameId = `${uid}-frame`
  const titleId = `${uid}-title`
  const descId = `${uid}-desc`
  const breedName = breed?.name ?? 'dog'
  const [eyeX, eyeY] = face.eye

  return (
    <svg
      ref={svgRef}
      className="mascot"
      viewBox={`0 0 ${VIEWBOX.w} ${VIEWBOX.h}`}
      width={size}
      height={(size * VIEWBOX.h) / VIEWBOX.w}
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <title id={titleId}>{`A cartoon ${breedName} working as a ${jobTitle}`}</title>
      <desc id={descId}>
        {`An illustration of a ${breedName} dressed for the job of ${jobTitle}.`}
      </desc>

      <defs>
        <clipPath id={clipId}>
          <path d={hull} />
        </clipPath>
        <clipPath id={frameId}>
          <rect x="4" y="4" width="392" height="292" rx="34" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${frameId})`}>
        <rect x="4" y="4" width="392" height="292" fill={art.backdrop} />
        {art.scene}
        {/* A floor to stand on, so the dog isn't floating on a swatch. */}
        <rect x="0" y="244" width="400" height="56" fill={INK} opacity="0.09" />
        <ellipse cx="252" cy="286" rx="116" ry="12" fill={INK} opacity="0.14" />

        <g strokeLinejoin="round" strokeLinecap="round">
          <path d={pose.tails[tail]} fill={dark} stroke={INK} strokeWidth="5" />

          {/* Far legs sit behind the body in a darker shade so the near pair reads. */}
          <g fill={dark} stroke={INK} strokeWidth="5">
            {pose.farLegs.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          <path d={hull} fill={coat} />

          {/* Markings, clipped so they can never spill past the silhouette. */}
          <g clipPath={`url(#${clipId})`}>
            {marking === 'saddle' && <path d={pose.saddle} fill={dark} />}
            {marking === 'spots' && (
              <g fill={dark}>
                {pose.spots.map((spot) => (
                  <ellipse key={`${spot.cx}-${spot.cy}`} {...spot} />
                ))}
              </g>
            )}
            <path d={pose.belly} fill={light} />
            {/* Form. Flat fills alone read as a sticker; a shadow under the jaw,
                chest and belly plus a highlight along the spine gives the dog a
                light direction and makes it look rounded. */}
            <path d={pose.shadow} fill={INK} opacity="0.1" />
            <path d={pose.highlight} fill="#FFFFFF" opacity="0.17" />
            {art.body}
          </g>

          <path d={hull} fill="none" stroke={INK} strokeWidth="5.5" />

          {/* A seated dog shows a folded hind foot rather than a back leg. */}
          {pose.seatedFoot && (
            <path d={pose.seatedFoot} fill={coat} stroke={INK} strokeWidth="5" />
          )}

          {/* Near legs, drawn over the body the way the outline style wants. */}
          <g fill={coat} stroke={INK} strokeWidth="5">
            {pose.nearLegs.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          {/* Interior line work: what separates a drawing from a silhouette. */}
          <g fill="none" stroke={INK} strokeWidth="4">
            <path d={face.cheek} />
            {pose.lines.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          {/* ...and in coat colour where the line crosses a dark marking. */}
          <g fill="none" stroke={coat} strokeWidth="4.5" opacity="0.85">
            {pose.coatLines.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>

          <Ear type={ear} part="far" coat={coat} dark={dark} />

          <path d={face.nose} fill={INK} stroke={INK} strokeWidth="4" />
          <path d={face.mouth} fill="none" stroke={INK} strokeWidth="4" />

          {/* The white backing matters: a dark pupil on a dark coat vanishes
              without it and the dog looks eyeless. */}
          <path
            d={`M${eyeX - 17} ${eyeY - 1} C${eyeX - 8} ${eyeY - 8} ${eyeX + 6} ${eyeY - 8} ${eyeX + 13} ${eyeY} C${eyeX + 6} ${eyeY + 9} ${eyeX - 8} ${eyeY + 10} ${eyeX - 17} ${eyeY - 1} Z`}
            fill="#FFFDF7"
            stroke={INK}
            strokeWidth="4.5"
          />
          <circle cx={eyeX} cy={eyeY} r="5" fill={INK} />
          <circle cx={eyeX + 1.8} cy={eyeY - 2} r="1.7" fill="#FFFFFF" />
          <path d={face.brow} fill="none" stroke={INK} strokeWidth="5" />

          {art.head}
          <Ear type={ear} part="near" coat={coat} dark={dark} />
          {art.prop}
        </g>
      </g>
    </svg>
  )
}
