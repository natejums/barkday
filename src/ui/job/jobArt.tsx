import type { ReactNode } from 'react'

/**
 * The costume department.
 *
 * One entry per job, in the mascot's 400x300 coordinate space:
 *
 * - `body`  is clipped to the dog's silhouette, so it reads as worn rather
 *           than stuck on. Vests, aprons, hi-vis and so on go here.
 * - `head`  is drawn over the ears and face: caps, helmets, glasses.
 * - `prop`  is anything in the scene that isn't on the dog.
 *
 * Everything is flat fills and heavy ink, matching the mascot, and nothing is
 * fetched. None of this is a claim about the dog — the whole tab is a joke.
 */

const INK = '#241C18'

export interface JobArt {
  backdrop: string
  body?: ReactNode
  head?: ReactNode
  prop?: ReactNode
}

const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
const thin = { stroke: INK, strokeWidth: 3.6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

/* ------------------------------------------------------------------ *
 * Shared garments
 * ------------------------------------------------------------------ */

/** A blanket-style vest over the torso. Clipped to the body by the mascot. */
function Vest({ fill, trim }: { fill: string; trim: string }) {
  return (
    <g>
      <path
        d="M196 108 C236 102 302 114 332 140 C344 158 346 184 338 204 C318 216 262 218 220 210 C214 182 204 138 196 108 Z"
        fill={fill}
      />
      <path
        d="M196 108 C210 150 216 180 220 210 C236 213 256 215 274 215 C266 178 256 136 246 110 Z"
        fill={trim}
      />
      <path d="M300 120 C318 130 332 148 338 168" fill="none" stroke={trim} strokeWidth="7" />
    </g>
  )
}

/** A peaked cap, the peak pointing the way the dog faces. */
function PeakedCap({ crown, band, badge }: { crown: string; band: string; badge?: string }) {
  return (
    <g>
      <path d="M106 52 C110 28 130 16 150 18 C172 20 186 34 186 54 Z" fill={crown} {...line} />
      <path d="M104 50 L188 50 C192 50 192 62 188 62 L104 62 C100 62 100 50 104 50 Z" fill={band} {...line} />
      <path d="M106 56 C88 58 74 64 66 74 C80 82 98 80 110 70 Z" fill={crown} {...line} />
      {badge && <circle cx="146" cy="36" r="8" fill={badge} {...thin} />}
    </g>
  )
}

/** In profile you see one lens and the arm running back to the ear. */
function Specs() {
  return (
    <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round">
      <circle cx="119" cy="77" r="18" fill="#FFFFFF" fillOpacity="0.3" />
      <path d="M137 73 C152 69 166 63 176 55" />
      <path d="M101 73 C96 71 92 69 89 66" />
    </g>
  )
}

/** A headset with the boom mic reaching toward the muzzle. */
function Headset({ fill }: { fill: string }) {
  return (
    <g>
      <path d="M120 44 C132 26 158 24 174 40" fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M120 44 C132 26 158 24 174 40" fill="none" stroke={fill} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="118" cy="52" rx="11" ry="13" fill={fill} {...line} />
      <path d="M112 60 C100 76 90 88 80 96" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle cx="78" cy="98" r="7" fill={fill} {...thin} />
    </g>
  )
}

/* ------------------------------------------------------------------ *
 * The catalogue
 * ------------------------------------------------------------------ */

export const JOB_ART: Readonly<Record<string, JobArt>> = {
  'operations-manager': {
    backdrop: '#CFE1F6',
    body: <Vest fill="#3E6DA8" trim="#2B5183" />,
    head: <Headset fill="#2B5183" />,
    prop: (
      <g>
        <rect x="44" y="188" width="86" height="96" rx="8" fill="#C9A978" {...line} />
        <rect x="56" y="200" width="62" height="72" rx="4" fill="#FFFDF7" {...thin} />
        <rect x="70" y="180" width="34" height="16" rx="6" fill="#8E7246" {...thin} />
        <g stroke={INK} strokeWidth="4" strokeLinecap="round">
          <path d="M66 218 L108 218" />
          <path d="M66 234 L108 234" />
          <path d="M66 250 L92 250" />
        </g>
      </g>
    ),
  },

  detective: {
    backdrop: '#DCD2BF',
    body: <Vest fill="#8A6A44" trim="#6A4F30" />,
    head: (
      <g>
        <path d="M104 54 C108 30 130 18 152 20 C176 22 190 38 188 58 Z" fill="#7E6038" {...line} />
        <path d="M100 52 C84 54 72 62 66 72 C82 80 100 78 112 68 Z" fill="#7E6038" {...line} />
        <path d="M180 52 C196 54 206 62 210 72 C196 80 180 78 170 68 Z" fill="#6A4F30" {...line} />
        <path d="M104 50 L188 50 C192 50 192 60 188 60 L104 60 C100 60 100 50 104 50 Z" fill="#5C4427" {...line} />
      </g>
    ),
    prop: (
      <g>
        <circle cx="86" cy="212" r="38" fill="#CFE6F2" fillOpacity="0.85" stroke={INK} strokeWidth="7" />
        <path d="M60 240 L36 268" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M60 240 L36 268" stroke="#8A6A44" strokeWidth="7" strokeLinecap="round" />
        <path d="M70 198 C76 190 88 186 98 190" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },

  'head-of-security': {
    backdrop: '#C7D3E4',
    body: (
      <g>
        <Vest fill="#3A5FA0" trim="#2A4679" />
        <rect x="232" y="136" width="92" height="36" rx="6" fill="#E9D45C" />
        <rect x="232" y="136" width="92" height="36" rx="6" fill="none" stroke={INK} strokeWidth="4" />
        <text
          x="278"
          y="161"
          textAnchor="middle"
          fontSize="19"
          fontWeight="700"
          letterSpacing="0.5"
          fontFamily="system-ui, sans-serif"
          fill={INK}
        >
          K9
        </text>
      </g>
    ),
    head: <PeakedCap crown="#3A5FA0" band="#2A4679" badge="#E9D45C" />,
    prop: (
      <g>
        <path d="M70 196 L70 268" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M70 196 L70 268" stroke="#8E7246" strokeWidth="6" strokeLinecap="round" />
        <path d="M46 196 C46 178 60 166 78 166 C96 166 110 178 110 196 Z" fill="#D8DEE8" {...line} />
      </g>
    ),
  },

  'startup-founder': {
    backdrop: '#D9E8DE',
    body: <Vest fill="#5B6B7A" trim="#3F4B56" />,
    head: (
      <g>
        <path d="M108 52 C112 32 132 22 152 24 C174 26 188 40 188 58 L108 58 Z" fill="#5B6B7A" {...line} />
        <path d="M108 54 C92 58 80 66 74 78 C88 84 104 80 114 70 Z" fill="#4A5763" {...line} />
      </g>
    ),
    prop: (
      <g>
        <path d="M38 258 L52 196 L128 196 L142 258 Z" fill="#C8CFD6" {...line} />
        <rect x="52" y="196" width="76" height="56" rx="4" fill="#2F3B46" {...thin} />
        <path d="M66 240 L114 240" stroke="#8FD1A8" strokeWidth="5" strokeLinecap="round" />
        <path d="M66 226 L104 226" stroke="#8FD1A8" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },

  'executive-assistant': {
    backdrop: '#F1DCE8',
    body: <Vest fill="#9C5F86" trim="#784667" />,
    head: <Headset fill="#784667" />,
    prop: (
      <g>
        <rect x="42" y="196" width="94" height="84" rx="8" fill="#B8749C" {...line} />
        <rect x="56" y="208" width="66" height="60" rx="4" fill="#FFFDF7" {...thin} />
        <g stroke={INK} strokeWidth="4" strokeLinecap="round">
          <path d="M66 224 L112 224" />
          <path d="M66 240 L112 240" />
          <path d="M66 256 L96 256" />
        </g>
        <path d="M60 190 L60 204 M118 190 L118 204" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },

  'camp-counsellor': {
    backdrop: '#D8EAD1',
    body: <Vest fill="#4F8A4C" trim="#376835" />,
    head: (
      <g>
        <path d="M110 50 C114 30 132 20 150 22 C170 24 184 36 184 54 Z" fill="#C9B373" {...line} />
        <path d="M100 56 C100 49 120 46 148 46 C178 46 196 49 196 56 C196 63 178 66 148 66 C120 66 100 63 100 56 Z" fill="#B49D5C" {...line} />
      </g>
    ),
    prop: (
      <g>
        <path d="M58 272 L92 196 L126 272 Z" fill="#E2683F" {...line} />
        <path d="M74 236 L110 236" stroke={INK} strokeWidth="4.5" />
        <circle cx="92" cy="186" r="9" fill="#E9D45C" {...thin} />
      </g>
    ),
  },

  'mattress-tester': {
    backdrop: '#DDD7EE',
    body: <Vest fill="#7B6BB0" trim="#5D4F8C" />,
    head: (
      <g>
        <path d="M98 70 C112 58 142 54 166 60 C178 63 184 70 182 78 C166 88 128 90 106 82 C98 79 94 74 98 70 Z" fill="#4A3F72" {...line} />
        <path d="M182 72 C196 70 204 62 204 52" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    prop: (
      <g>
        <path d="M36 220 C36 200 60 190 88 190 C116 190 140 200 140 220 C140 244 116 256 88 256 C60 256 36 244 36 220 Z" fill="#F3EEFA" {...line} />
        <path d="M58 212 C70 204 106 204 118 212" fill="none" stroke="#B9AEDB" strokeWidth="5" strokeLinecap="round" />
        <text x="166" y="120" fontSize="40" fill={INK} fontFamily="system-ui, sans-serif">z</text>
        <text x="196" y="92" fontSize="30" fill={INK} fontFamily="system-ui, sans-serif">z</text>
      </g>
    ),
  },

  'stand-up-comedian': {
    backdrop: '#C8B9A6',
    body: <Vest fill="#43392F" trim="#2E2721" />,
    head: (
      <g>
        <path d="M150 128 C160 138 168 150 172 164 L156 170 C150 156 142 144 134 136 Z" fill="#A8323A" {...line} />
        <path d="M140 146 L166 138 L170 156 L146 162 Z" fill="#C4414A" {...thin} />
      </g>
    ),
    prop: (
      <g>
        <path d="M70 272 L70 206" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <path d="M70 272 L70 206" stroke="#5A5A5A" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="70" cy="194" rx="17" ry="20" fill="#3C3C3C" {...line} />
        <path d="M44 276 L96 276" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      </g>
    ),
  },

  'search-and-rescue': {
    backdrop: '#FBE4C6',
    body: (
      <g>
        <Vest fill="#E2742C" trim="#B7551A" />
        <path d="M212 132 C250 126 306 140 336 166" fill="none" stroke="#F7E9A8" strokeWidth="10" />
        <path d="M220 178 C258 174 306 184 338 198" fill="none" stroke="#F7E9A8" strokeWidth="10" />
      </g>
    ),
    head: (
      <g>
        <path d="M104 54 C108 28 130 16 152 18 C176 20 190 36 188 58 Z" fill="#E2742C" {...line} />
        <path d="M100 54 L192 54 C196 54 196 64 192 64 L100 64 C96 64 96 54 100 54 Z" fill="#B7551A" {...line} />
      </g>
    ),
    prop: (
      <g>
        <ellipse cx="84" cy="230" rx="46" ry="40" fill="none" stroke={INK} strokeWidth="13" />
        <ellipse cx="84" cy="230" rx="46" ry="40" fill="none" stroke="#D8C49A" strokeWidth="7" />
        <ellipse cx="84" cy="230" rx="27" ry="22" fill="none" stroke={INK} strokeWidth="11" />
        <ellipse cx="84" cy="230" rx="27" ry="22" fill="none" stroke="#D8C49A" strokeWidth="6" />
      </g>
    ),
  },

  'night-watchman': {
    backdrop: '#B9C4D8',
    body: <Vest fill="#2F3B52" trim="#1F293A" />,
    head: <PeakedCap crown="#2F3B52" band="#1F293A" badge="#C7D3E4" />,
    prop: (
      <g>
        <path d="M96 200 L96 252 C96 258 92 262 84 262 L62 262 C54 262 50 258 50 252 L50 200 Z" fill="#54606F" {...line} />
        <path d="M50 200 L96 200 L112 178 L34 178 Z" fill="#E9D45C" {...line} />
        <path d="M34 178 C24 160 26 140 38 126" fill="none" stroke="#F3E6A0" strokeWidth="7" strokeLinecap="round" />
      </g>
    ),
  },

  'food-critic': {
    backdrop: '#F6E2C7',
    body: (
      <g>
        <Vest fill="#6E4B74" trim="#523758" />
        <path d="M170 150 C190 142 214 144 228 156 C222 178 206 190 186 190 C174 178 168 164 170 150 Z" fill="#FFFDF7" />
      </g>
    ),
    head: (
      <g>
        <path d="M100 48 C104 28 126 16 150 18 C178 20 194 36 190 54 C160 62 126 60 100 48 Z" fill="#3C3C46" {...line} />
        <circle cx="146" cy="16" r="7" fill="#3C3C46" {...thin} />
      </g>
    ),
    prop: (
      <g>
        <circle cx="84" cy="230" r="46" fill="#FFFDF7" {...line} />
        <circle cx="84" cy="230" r="30" fill="none" stroke="#D8C49A" strokeWidth="4" />
        <path d="M40 176 L40 212" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M32 176 L32 192 M48 176 L48 192" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },

  therapist: {
    backdrop: '#D8E7E3',
    body: <Vest fill="#5E8C84" trim="#416761" />,
    head: <Specs />,
    prop: (
      <g>
        <rect x="42" y="192" width="88" height="90" rx="8" fill="#F3E7C8" {...line} />
        <g stroke={INK} strokeWidth="4" strokeLinecap="round">
          <path d="M58 216 L116 216" />
          <path d="M58 234 L116 234" />
          <path d="M58 252 L96 252" />
        </g>
        <path d="M130 206 L156 180" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <path d="M130 206 L156 180" stroke="#C98A4B" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },

  'demolition-contractor': {
    backdrop: '#F6E1B6',
    body: (
      <g>
        <Vest fill="#E8C33C" trim="#C09C1E" />
        <path d="M214 134 C252 128 306 142 336 168" fill="none" stroke="#FFFDF7" strokeWidth="11" />
      </g>
    ),
    head: (
      <g>
        <path d="M104 52 C108 26 130 14 152 16 C176 18 190 34 188 56 Z" fill="#E8A32C" {...line} />
        <path d="M96 52 L196 52 C202 52 202 64 196 64 L96 64 C90 64 90 52 96 52 Z" fill="#C9861A" {...line} />
        <path d="M146 18 L146 52" stroke="#C9861A" strokeWidth="6" />
      </g>
    ),
    prop: (
      <g>
        <path d="M40 272 L104 196" stroke={INK} strokeWidth="15" strokeLinecap="round" />
        <path d="M40 272 L104 196" stroke="#A97B45" strokeWidth="8" strokeLinecap="round" />
        <rect x="88" y="160" width="46" height="40" rx="6" transform="rotate(40 111 180)" fill="#8E949C" {...line} />
      </g>
    ),
  },

  librarian: {
    backdrop: '#E2D8CB',
    body: <Vest fill="#7A6250" trim="#5A4637" />,
    head: <Specs />,
    prop: (
      <g>
        <path d="M34 198 L86 186 L86 272 L34 282 Z" fill="#B4473F" {...line} />
        <path d="M86 186 L138 198 L138 282 L86 272 Z" fill="#C85B50" {...line} />
        <path d="M86 186 L86 272" stroke={INK} strokeWidth="4.5" />
        <g stroke={INK} strokeWidth="3.4" strokeLinecap="round" opacity="0.6">
          <path d="M46 214 L76 208" />
          <path d="M46 230 L76 224" />
          <path d="M96 210 L126 216" />
          <path d="M96 226 L126 232" />
        </g>
      </g>
    ),
  },

  'motivational-speaker': {
    backdrop: '#FAD8D8',
    body: (
      <g>
        <Vest fill="#B8434C" trim="#8E2F38" />
        <path d="M196 108 C210 150 216 180 220 210 C230 212 242 214 254 214 C244 174 230 136 218 110 Z" fill="#FFFDF7" />
      </g>
    ),
    head: <Headset fill="#8E2F38" />,
    prop: (
      <g>
        <path d="M34 198 L96 176 L96 266 L34 244 Z" fill="#E8B13C" {...line} />
        <path d="M96 176 C122 182 134 200 134 221 C134 242 122 260 96 266 Z" fill="#F0C76A" {...line} />
        <g stroke={INK} strokeWidth="5" strokeLinecap="round">
          <path d="M148 186 C162 180 176 180 188 186" />
          <path d="M152 214 C168 212 182 212 196 214" />
        </g>
      </g>
    ),
  },
}

const FALLBACK: JobArt = { backdrop: '#DFE4EA' }

export function artFor(jobId: string): JobArt {
  return JOB_ART[jobId] ?? FALLBACK
}
