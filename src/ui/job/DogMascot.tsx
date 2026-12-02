import { useId } from 'react'
import type { Breed } from '../../core'
import { artFor } from './jobArt'

/**
 * A cartoon dog in side profile, assembled rather than drawn.
 *
 * 247 breeds times 15 jobs is far too many pictures to draw by hand, so the
 * mascot is procedural: the silhouette, ears, muzzle length, coat colours,
 * markings and tail come from the breed, and the uniform, headgear and props
 * come from the job. Every combination renders, nothing is fetched, and the
 * whole thing is a sticker on its own backdrop so it reads the same in light
 * and dark themes.
 *
 * The drawing is deliberately flat: heavy ink outline, solid fills, no
 * gradients. That style survives being scaled down to a thumbnail, which a
 * shaded illustration does not.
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
 * Three hand-tuned body outlines rather than one path warped by a
 * parameter: a muzzle that slides along a shared curve goes wrong at the
 * extremes, and there are only three lengths to draw.
 * ------------------------------------------------------------------ */

const HULLS: Readonly<Record<MuzzleType, string>> = {
  medium:
    'M58 96 C58 84 68 80 82 80 C92 80 99 79 105 78 C109 62 119 51 135 48 ' +
    'C155 44 173 54 179 72 C184 88 188 100 196 110 C206 120 224 116 246 114 ' +
    'C278 111 308 120 324 137 C336 150 340 166 336 184 C333 196 324 202 312 204 ' +
    'C288 208 248 208 220 204 C202 201 186 194 178 180 C172 170 166 158 158 148 ' +
    'C152 140 146 134 137 131 C121 129 107 129 97 127 C86 125 78 121 72 115 ' +
    'C63 108 57 104 58 96 Z',
  long:
    'M44 98 C44 86 54 81 70 81 C84 81 94 80 103 78 C107 62 118 51 134 48 ' +
    'C154 44 172 54 178 72 C183 88 187 100 195 110 C205 120 223 116 245 114 ' +
    'C277 111 307 120 323 137 C335 150 339 166 335 184 C332 196 323 202 311 204 ' +
    'C287 208 247 208 219 204 C201 201 185 194 177 180 C171 170 165 158 157 148 ' +
    'C151 140 145 134 136 131 C118 129 100 130 88 128 C74 126 62 122 54 117 ' +
    'C46 111 42 104 44 98 Z',
  short:
    'M84 96 C84 86 90 80 102 79 C106 64 116 52 132 48 C152 44 170 54 177 72 ' +
    'C183 88 187 100 195 110 C205 120 223 116 245 114 C277 111 307 120 323 137 ' +
    'C335 150 339 166 335 184 C332 196 323 202 311 204 C287 208 247 208 219 204 ' +
    'C201 201 185 194 177 180 C171 170 165 158 157 148 C151 140 144 134 134 131 ' +
    'C120 128 106 128 96 125 C88 122 84 110 84 96 Z',
}

/** Where the nose, mouth and eye sit for each muzzle length. */
const FACE: Readonly<
  Record<MuzzleType, { nose: string; mouth: string; eye: [number, number]; brow: string }>
> = {
  medium: {
    nose: 'M58 96 C56 85 62 78 72 78 C81 78 86 86 84 95 Z',
    mouth: 'M72 112 C84 120 98 123 110 119',
    eye: [118, 77],
    brow: 'M99 63 C110 56 125 57 132 64',
  },
  long: {
    nose: 'M44 98 C42 87 48 80 58 80 C67 80 72 88 70 97 Z',
    mouth: 'M58 114 C72 122 88 125 102 121',
    eye: [116, 77],
    brow: 'M97 63 C108 56 123 57 130 64',
  },
  short: {
    nose: 'M84 94 C82 83 88 76 98 76 C107 76 112 84 110 93 Z',
    mouth: 'M92 110 C100 118 112 121 122 117',
    eye: [124, 75],
    brow: 'M106 61 C116 54 130 55 137 62',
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
  Greyhound: 'straight',
  Whippet: 'straight',
  'Doberman Pinscher': 'stub',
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
  'German Shepherd Dog': { coat: '#A86A3A', dark: '#46332A', light: '#CAA06A', marking: 'saddle' },
  'Belgian Malinois': { coat: '#C08A45', dark: '#4A3A2C', light: '#DCB37B', marking: 'saddle' },
  Rottweiler: { coat: '#36302A', dark: '#241F1B', light: '#9A6530', marking: 'saddle' },
  'Doberman Pinscher': { coat: '#36302A', dark: '#241F1B', light: '#9A6530', marking: 'saddle' },
  'Bernese Mountain Dog': { coat: '#36302A', dark: '#241F1B', light: '#EFE4D2', marking: 'saddle' },
  Beagle: { coat: '#C98A4B', dark: '#4A3A2C', light: '#F2E8D8', marking: 'saddle' },
  'Border Collie': { coat: '#3A332C', dark: '#2A251F', light: '#F4ECDE', marking: 'spots' },
  Dalmatian: { coat: '#F1EBE1', dark: '#3A332C', light: '#FFFBF3', marking: 'spots' },
  'Siberian Husky': { coat: '#9B9A94', dark: '#4A453F', light: '#FBF7EF', marking: 'spots' },
  'Golden Retriever': { coat: '#DCA549', dark: '#B4812F', light: '#F3E0B4', marking: 'solid' },
  'Labrador Retriever': { coat: '#D9B98A', dark: '#B1905F', light: '#F2E6CE', marking: 'solid' },
  'Poodle (Standard)': { coat: '#EFE8DC', dark: '#C9BFAD', light: '#FFFBF3', marking: 'solid' },
  Samoyed: { coat: '#F2EDE4', dark: '#CFC6B6', light: '#FFFFFA', marking: 'solid' },
  'Shiba Inu': { coat: '#CC7436', dark: '#A4541F', light: '#F6E7D2', marking: 'solid' },
  Pug: { coat: '#DCBF92', dark: '#3A332C', light: '#EFDFC2', marking: 'solid' },
  'French Bulldog': { coat: '#9B9A94', dark: '#5A5650', light: '#D8D5CE', marking: 'solid' },
  Greyhound: { coat: '#A5A49D', dark: '#6E6C65', light: '#DAD8D1', marking: 'solid' },
  'Great Dane': { coat: '#A5A49D', dark: '#6E6C65', light: '#DAD8D1', marking: 'spots' },
  Chihuahua: { coat: '#D9B98A', dark: '#A8864F', light: '#F2E6CE', marking: 'solid' },
  Boxer: { coat: '#C27A3A', dark: '#3A332C', light: '#F2E6CE', marking: 'solid' },
  'Pembroke Welsh Corgi': { coat: '#CE8A43', dark: '#A4661F', light: '#F6ECDA', marking: 'solid' },
}

const COATS: readonly Palette[] = [
  { coat: '#C98A4B', dark: '#8E5C2B', light: '#EFDCBB', marking: 'solid' },
  { coat: '#8A5F38', dark: '#5B3C21', light: '#D9BE99', marking: 'solid' },
  { coat: '#4A423A', dark: '#2E2822', light: '#B4A896', marking: 'solid' },
  { coat: '#E4D6BC', dark: '#B2A288', light: '#F8F1E3', marking: 'solid' },
  { coat: '#9B9A94', dark: '#6A6963', light: '#D5D4CE', marking: 'solid' },
  { coat: '#D9B98A', dark: '#A68B5E', light: '#F2E2C6', marking: 'solid' },
  { coat: '#B5603A', dark: '#813C1E', light: '#E6C0A2', marking: 'solid' },
  { coat: '#B98F5E', dark: '#876238', light: '#E8D5B6', marking: 'saddle' },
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

function Tail({ type, coat }: { type: TailType; coat: string }) {
  const paths: Record<TailType, { d: string; outer: number; inner: number }> = {
    plume: { d: 'M332 152 C354 162 362 188 354 214 C349 230 343 242 336 252', outer: 27, inner: 17 },
    straight: { d: 'M332 154 C356 166 368 190 372 214', outer: 19, inner: 11 },
    curl: { d: 'M330 150 C356 140 372 156 366 174 C361 189 344 192 336 180', outer: 25, inner: 15 },
    stub: { d: 'M330 156 C342 150 350 152 352 160', outer: 24, inner: 14 },
  }
  const { d, outer, inner } = paths[type]
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={outer} />
      <path d={d} stroke={coat} strokeWidth={inner} />
    </g>
  )
}

function Ears({ type, coat, dark }: { type: EarType; coat: string; dark: string }) {
  const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const }
  switch (type) {
    case 'prick':
      return (
        <g>
          <path d="M156 52 C160 34 168 20 178 14 C187 28 189 48 185 68 Z" fill={dark} {...line} />
          <path d="M124 54 C122 34 126 16 135 8 C145 20 151 40 151 62 Z" fill={coat} {...line} />
          <path d="M131 50 C130 34 132 24 137 18 C143 28 146 40 146 54 Z" fill="#D79C5F" stroke="none" />
        </g>
      )
    case 'button':
      return (
        <g>
          <path d="M158 54 C166 38 178 32 186 36 C182 48 178 58 176 68 Z" fill={dark} {...line} />
          <path d="M126 56 C126 38 134 24 146 22 C150 34 148 50 144 64 Z" fill={coat} {...line} />
          <path d="M130 50 C132 38 137 30 143 29 C145 38 143 48 140 56 Z" fill="#D79C5F" stroke="none" />
        </g>
      )
    case 'rose':
      return (
        <g>
          <path d="M160 58 C172 50 184 52 188 62 C182 70 170 74 160 70 Z" fill={dark} {...line} />
          <path d="M134 56 C146 46 160 48 164 58 C158 68 144 72 133 68 Z" fill={coat} {...line} />
        </g>
      )
    default:
      return (
        <g>
          <path
            d="M160 56 C178 56 188 72 186 96 C185 114 178 126 168 130 C158 122 154 96 155 72 Z"
            fill={dark}
            {...line}
          />
          <path
            d="M128 54 C148 52 160 70 158 96 C157 116 150 130 139 134 C128 126 123 98 124 72 Z"
            fill={coat}
            {...line}
          />
        </g>
      )
  }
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
}

export function DogMascot({ breed, jobId, jobTitle, size = 260 }: Props) {
  const art = artFor(jobId)
  const { ear, muzzle, tail, coat, dark, light, marking } = featuresFor(breed)
  const hull = HULLS[muzzle]
  const face = FACE[muzzle]
  const uid = useId()
  const clipId = `${uid}-hull`
  const titleId = `${uid}-title`
  const descId = `${uid}-desc`
  const breedName = breed?.name ?? 'dog'
  const [eyeX, eyeY] = face.eye

  return (
    <svg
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
      </defs>

      <rect x="4" y="4" width="392" height="292" rx="34" fill={art.backdrop} />

      <g strokeLinejoin="round" strokeLinecap="round">
        <Tail type={tail} coat={coat} />

        {/* Far legs sit behind the body in a darker shade so the near pair reads. */}
        <g fill={dark} stroke={INK} strokeWidth="5">
          <path d="M178 174 C192 172 199 184 197 202 C195 224 193 246 193 256 C193 262 195 264 200 265 C205 266 207 269 207 273 C207 278 203 280 196 280 L177 280 C170 280 167 278 167 273 C167 269 169 266 173 265 C177 264 179 262 179 256 C179 242 176 220 174 202 C172 184 173 176 178 174 Z" />
          <path d="M274 160 C294 166 302 190 296 212 C292 228 288 242 288 252 C288 259 290 262 294 263 C298 264 300 267 300 271 C300 276 296 278 289 278 L272 278 C265 278 262 276 262 271 C262 267 264 264 268 263 C272 262 274 259 274 252 C274 240 276 226 280 212 C284 196 282 178 270 168 Z" />
        </g>

        <path d={hull} fill={coat} />

        {/* Markings, clipped so they can never spill past the silhouette. */}
        <g clipPath={`url(#${clipId})`}>
          {marking === 'saddle' && (
            <path
              d="M200 106 C230 106 274 110 302 124 C328 137 342 160 338 184 C335 200 320 208 302 212 C278 217 250 216 232 212 C228 178 212 134 200 106 Z"
              fill={dark}
            />
          )}
          {marking === 'spots' && (
            <g fill={dark}>
              <ellipse cx="250" cy="140" rx="34" ry="28" />
              <ellipse cx="312" cy="178" rx="26" ry="22" />
              <ellipse cx="196" cy="120" rx="18" ry="16" />
              <ellipse cx="140" cy="62" rx="22" ry="18" />
            </g>
          )}
          <path
            d="M162 152 C176 174 198 190 226 198 C246 203 270 205 292 206 L292 220 L156 220 Z"
            fill={light}
          />
          {art.body}
        </g>

        <path d={hull} fill="none" stroke={INK} strokeWidth="5.5" />

        {/* Near legs, drawn over the body the way the outline style wants. */}
        <g fill={coat} stroke={INK} strokeWidth="5">
          <path d="M198 178 C214 176 222 188 220 206 C218 230 215 252 215 262 C215 268 217 270 222 271 C227 272 229 275 229 279 C229 284 225 286 218 286 L198 286 C191 286 188 284 188 279 C188 275 190 272 194 271 C198 270 200 268 200 262 C200 248 197 226 195 206 C193 188 193 180 198 178 Z" />
          <path d="M294 166 C316 172 324 196 318 218 C314 234 310 248 310 258 C310 265 312 268 316 269 C320 270 322 273 322 277 C322 282 318 284 311 284 L293 284 C286 284 283 282 283 277 C283 273 285 270 289 269 C293 268 295 265 295 258 C295 246 297 232 301 218 C305 202 303 184 290 174 Z" />
        </g>

        <Ears type={ear} coat={coat} dark={dark} />

        <path d={face.nose} fill={INK} stroke={INK} strokeWidth="4" />
        <path d={face.mouth} fill="none" stroke={INK} strokeWidth="4" />

        {/* The white backing matters: a dark pupil on a dark coat vanishes
            without it and the dog looks eyeless. */}
        <path
          d={`M${eyeX - 16} ${eyeY - 1} C${eyeX - 7} ${eyeY - 8} ${eyeX + 7} ${eyeY - 8} ${eyeX + 14} ${eyeY} C${eyeX + 7} ${eyeY + 9} ${eyeX - 7} ${eyeY + 10} ${eyeX - 16} ${eyeY - 1} Z`}
          fill="#FFFDF7"
          stroke={INK}
          strokeWidth="4.5"
        />
        <circle cx={eyeX + 1} cy={eyeY} r="5" fill={INK} />
        <circle cx={eyeX + 2.8} cy={eyeY - 2} r="1.7" fill="#FFFFFF" />
        <path d={face.brow} fill="none" stroke={INK} strokeWidth="5" />

        {art.head}
        {art.prop}
      </g>
    </svg>
  )
}
