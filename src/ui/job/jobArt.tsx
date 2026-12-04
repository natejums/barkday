import type { ReactNode } from 'react'

/**
 * The costume department.
 *
 * One entry per job, in the mascot's 400x300 coordinate space:
 *
 * - `scene` sits behind the dog: a hint of a workplace, kept faint so it
 *           never competes with the subject.
 * - `body`  is clipped to the dog's silhouette, so it reads as worn rather
 *           than stuck on. Vests, aprons and hi-vis go here.
 * - `head`  is drawn over the face but *under* the near ear, so caps sit on
 *           the head instead of swallowing it.
 * - `prop`  is whatever the dog brought to work. Props live left of x=150 to
 *           stay clear of the front legs.
 *
 * Everything is flat fills and heavy ink, matching the mascot, and nothing is
 * fetched. None of this is a claim about the dog — the whole tab is a joke.
 */

const INK = '#241C18'

export interface JobArt {
  backdrop: string
  scene?: ReactNode
  body?: ReactNode
  head?: ReactNode
  prop?: ReactNode
}

const line = {
  stroke: INK,
  strokeWidth: 5,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
}
const thin = {
  stroke: INK,
  strokeWidth: 3.6,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
}

/* ------------------------------------------------------------------ *
 * Scenery — faint, behind the dog
 * ------------------------------------------------------------------ */

function Windows() {
  return (
    <g fill={INK} opacity="0.07">
      <rect x="40" y="40" width="80" height="100" rx="8" />
      <rect x="250" y="30" width="90" height="110" rx="8" />
    </g>
  )
}

function Bricks() {
  return (
    <g stroke={INK} opacity="0.1" strokeWidth="3">
      {[60, 92, 124, 156, 188, 220].map((y) => (
        <path key={y} d={`M0 ${y} L400 ${y}`} />
      ))}
      {[76, 140, 204].map((y, row) =>
        [0, 80, 160, 240, 320].map((x) => (
          <path key={`${y}-${x}`} d={`M${x + (row % 2 ? 40 : 0)} ${y - 16} L${x + (row % 2 ? 40 : 0)} ${y + 16}`} />
        )),
      )}
    </g>
  )
}

function Moon() {
  return (
    <g>
      <circle cx="330" cy="58" r="30" fill="#FFFFFF" opacity="0.5" />
      <g fill="#FFFFFF" opacity="0.6">
        <circle cx="258" cy="40" r="3.4" />
        <circle cx="286" cy="96" r="2.6" />
        <circle cx="206" cy="58" r="2.6" />
        <circle cx="372" cy="118" r="3" />
      </g>
    </g>
  )
}

function Trees() {
  return (
    <g opacity="0.14" fill={INK}>
      <path d="M36 246 L70 150 L104 246 Z" />
      <path d="M300 246 L336 140 L372 246 Z" />
      <path d="M236 246 L262 182 L288 246 Z" />
    </g>
  )
}

function Mountains() {
  return (
    <g opacity="0.14" fill={INK}>
      <path d="M-10 246 L80 110 L170 246 Z" />
      <path d="M140 246 L250 86 L360 246 Z" />
    </g>
  )
}

function Shelves() {
  return (
    <g opacity="0.12">
      <rect x="230" y="36" width="150" height="10" fill={INK} />
      <rect x="230" y="128" width="150" height="10" fill={INK} />
      <g fill={INK}>
        {[238, 252, 264, 280, 296, 310, 326, 344, 360].map((x, i) => (
          <rect key={x} x={x} y={46 + (i % 3) * 4} width={10} height={82 - (i % 3) * 4} />
        ))}
      </g>
    </g>
  )
}

function Spotlight() {
  return <path d="M150 -20 L80 250 L300 250 L230 -20 Z" fill="#FFFFFF" opacity="0.22" />
}

function Plant() {
  return (
    <g opacity="0.16" fill={INK}>
      <path d="M352 244 L340 180 L376 180 Z" />
      <path d="M358 180 C336 170 330 140 344 122 C358 134 364 158 358 180 Z" />
      <path d="M360 180 C382 168 388 140 374 122 C360 136 354 158 360 180 Z" />
    </g>
  )
}

function Whiteboard() {
  return (
    <g>
      <rect x="236" y="34" width="150" height="104" rx="6" fill="#FFFFFF" opacity="0.45" />
      <g stroke={INK} opacity="0.2" strokeWidth="4" strokeLinecap="round">
        <path d="M252 62 L330 62" />
        <path d="M252 84 L358 84" />
        <path d="M252 106 L310 106" />
      </g>
    </g>
  )
}

function Clock() {
  return (
    <g>
      <circle cx="330" cy="62" r="30" fill="#FFFFFF" opacity="0.45" />
      <circle cx="330" cy="62" r="30" fill="none" stroke={INK} opacity="0.18" strokeWidth="4" />
      <g stroke={INK} opacity="0.3" strokeWidth="4" strokeLinecap="round">
        <path d="M330 62 L330 44" />
        <path d="M330 62 L344 70" />
      </g>
    </g>
  )
}

function Doorway() {
  return (
    <g opacity="0.12">
      <rect x="248" y="22" width="130" height="224" rx="6" fill={INK} />
      <rect x="262" y="36" width="102" height="210" rx="4" fill="#FFFFFF" />
    </g>
  )
}

function Rubble() {
  return (
    <g opacity="0.14" fill={INK}>
      <path d="M282 246 L306 206 L334 246 Z" />
      <rect x="330" y="214" width="44" height="32" rx="4" />
      <rect x="250" y="226" width="30" height="20" rx="4" />
    </g>
  )
}

function TableEdge() {
  return (
    <g opacity="0.13" fill={INK}>
      <rect x="0" y="236" width="400" height="14" rx="4" />
      <rect x="40" y="250" width="16" height="50" />
      <rect x="330" y="250" width="16" height="50" />
    </g>
  )
}

function Stage() {
  return (
    <g>
      <path d="M150 -20 L90 246 L310 246 L250 -20 Z" fill="#FFFFFF" opacity="0.2" />
      <g opacity="0.12" fill={INK}>
        <rect x="0" y="238" width="400" height="12" />
      </g>
    </g>
  )
}

/* ------------------------------------------------------------------ *
 * Shared garments
 * ------------------------------------------------------------------ */

/** A blanket-style vest over the torso. Clipped to the body by the mascot. */
function Vest({ fill, trim }: { fill: string; trim: string }) {
  return (
    <g>
      <path
        d="M196 108 C236 102 302 114 332 140 C344 158 346 184 338 206 C318 218 262 220 220 212 C214 184 204 138 196 108 Z"
        fill={fill}
      />
      <path
        d="M196 108 C210 150 216 182 220 212 C236 215 256 217 274 217 C266 180 256 136 246 110 Z"
        fill={trim}
      />
      <path d="M300 120 C318 130 332 148 338 168" fill="none" stroke={trim} strokeWidth="7" />
    </g>
  )
}

/** A peaked cap, the peak pointing the way the dog faces. */
function PeakedCap({ crown, band, badge }: { crown: string; band: string; badge?: string }) {
  return (
    <g transform="translate(0,-11)">
      <path d="M104 50 C108 24 130 12 152 14 C176 16 190 32 190 52 Z" fill={crown} {...line} />
      <path d="M102 48 L192 48 C196 48 196 62 192 62 L102 62 C98 62 98 48 102 48 Z" fill={band} {...line} />
      <path d="M104 56 C84 58 70 64 62 76 C78 84 98 82 110 70 Z" fill={crown} {...line} />
      {badge && <circle cx="146" cy="32" r="9" fill={badge} {...thin} />}
    </g>
  )
}

/** In profile you see one lens and the arm running back to the ear. */
function Specs() {
  return (
    <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round">
      <circle cx="121" cy="73" r="19" fill="#FFFFFF" fillOpacity="0.32" />
      <path d="M140 69 C156 65 170 58 180 50" />
      <path d="M102 69 C97 67 93 65 90 62" />
    </g>
  )
}

/** A headset with the boom mic reaching toward the muzzle. */
function Headset({ fill }: { fill: string }) {
  return (
    <g>
      <path d="M118 38 C132 18 160 16 176 34" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <path d="M118 38 C132 18 160 16 176 34" fill="none" stroke={fill} strokeWidth="5.5" strokeLinecap="round" />
      <ellipse cx="116" cy="48" rx="12" ry="14" fill={fill} {...line} />
      <path d="M110 58 C98 74 88 86 78 94" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle cx="76" cy="96" r="8" fill={fill} {...thin} />
    </g>
  )
}

/* ------------------------------------------------------------------ *
 * The catalogue
 * ------------------------------------------------------------------ */

export const JOB_ART: Readonly<Record<string, JobArt>> = {
  'operations-manager': {
    backdrop: '#CFE1F6',
    scene: <Windows />,
    body: <Vest fill="#3E6DA8" trim="#2B5183" />,
    head: <Headset fill="#2B5183" />,
    prop: (
      <g>
        <rect x="26" y="168" width="104" height="116" rx="9" fill="#C9A978" {...line} />
        <rect x="40" y="184" width="76" height="86" rx="5" fill="#FFFDF7" {...thin} />
        <rect x="58" y="158" width="40" height="18" rx="7" fill="#8E7246" {...thin} />
        <g stroke={INK} strokeWidth="4.5" strokeLinecap="round">
          <path d="M52 204 L104 204" />
          <path d="M52 224 L104 224" />
          <path d="M52 244 L84 244" />
        </g>
      </g>
    ),
  },

  detective: {
    backdrop: '#DCD2BF',
    scene: <Spotlight />,
    body: <Vest fill="#8A6A44" trim="#6A4F30" />,
    head: (
      <g transform="translate(0,-11)">
        <path d="M102 50 C106 26 128 14 152 16 C178 18 192 34 190 56 Z" fill="#7E6038" {...line} />
        <path d="M98 48 C80 50 68 58 62 70 C80 78 98 76 110 66 Z" fill="#7E6038" {...line} />
        <path d="M182 48 C200 50 210 58 214 70 C198 78 182 76 172 66 Z" fill="#6A4F30" {...line} />
        <path d="M102 46 L190 46 C194 46 194 58 190 58 L102 58 C98 58 98 46 102 46 Z" fill="#5C4427" {...line} />
      </g>
    ),
    prop: (
      <g>
        <circle cx="80" cy="196" r="46" fill="#CFE6F2" fillOpacity="0.9" stroke={INK} strokeWidth="8" />
        <path d="M50 230 L22 268" stroke={INK} strokeWidth="16" strokeLinecap="round" />
        <path d="M50 230 L22 268" stroke="#8A6A44" strokeWidth="8" strokeLinecap="round" />
        <path d="M60 176 C68 166 82 162 94 167" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      </g>
    ),
  },

  'head-of-security': {
    backdrop: '#C7D3E4',
    scene: <Doorway />,
    body: (
      <g>
        <Vest fill="#3A5FA0" trim="#2A4679" />
        <rect x="232" y="138" width="94" height="38" rx="7" fill="#E9D45C" />
        <rect x="232" y="138" width="94" height="38" rx="7" fill="none" stroke={INK} strokeWidth="4" />
        <text
          x="279"
          y="165"
          textAnchor="middle"
          fontSize="20"
          fontWeight="700"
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
        <path d="M66 180 L66 276" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M66 180 L66 276" stroke="#8E7246" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M34 182 C34 160 48 146 70 146 C92 146 106 160 106 182 Z" fill="#D8DEE8" {...line} />
      </g>
    ),
  },

  'startup-founder': {
    backdrop: '#D9E8DE',
    scene: <Whiteboard />,
    body: <Vest fill="#5B6B7A" trim="#3F4B56" />,
    head: (
      <g transform="translate(0,-11)">
        <path d="M106 48 C110 26 132 16 154 18 C178 20 192 36 192 56 L106 56 Z" fill="#5B6B7A" {...line} />
        <path d="M106 50 C88 54 76 62 70 74 C86 82 104 78 114 66 Z" fill="#4A5763" {...line} />
      </g>
    ),
    prop: (
      <g>
        <path d="M18 268 L34 190 L136 190 L152 268 Z" fill="#C8CFD6" {...line} />
        <rect x="34" y="190" width="102" height="66" rx="5" fill="#2F3B46" {...thin} />
        <g strokeLinecap="round">
          <path d="M52 240 L118 240" stroke="#8FD1A8" strokeWidth="6" />
          <path d="M52 222 L104 222" stroke="#8FD1A8" strokeWidth="6" />
          <path d="M52 206 L86 206" stroke="#8FD1A8" strokeWidth="6" />
        </g>
      </g>
    ),
  },

  'executive-assistant': {
    backdrop: '#F1DCE8',
    scene: <Clock />,
    body: <Vest fill="#9C5F86" trim="#784667" />,
    head: <Headset fill="#784667" />,
    prop: (
      <g>
        <rect x="24" y="176" width="110" height="104" rx="9" fill="#B8749C" {...line} />
        <rect x="40" y="192" width="78" height="74" rx="5" fill="#FFFDF7" {...thin} />
        <g stroke={INK} strokeWidth="4.5" strokeLinecap="round">
          <path d="M52 212 L106 212" />
          <path d="M52 232 L106 232" />
          <path d="M52 252 L86 252" />
        </g>
        <path d="M46 166 L46 184 M112 166 L112 184" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </g>
    ),
  },

  'camp-counsellor': {
    backdrop: '#D8EAD1',
    scene: <Trees />,
    body: <Vest fill="#4F8A4C" trim="#376835" />,
    head: (
      <g transform="translate(0,-11)">
        <path d="M108 46 C112 24 132 14 152 16 C174 18 188 32 188 52 Z" fill="#C9B373" {...line} />
        <path d="M96 54 C96 46 118 42 148 42 C180 42 200 46 200 54 C200 62 180 66 148 66 C118 66 96 62 96 54 Z" fill="#B49D5C" {...line} />
      </g>
    ),
    prop: (
      <g>
        <path d="M40 272 L84 170 L128 272 Z" fill="#E2683F" {...line} />
        <path d="M60 228 L108 228" stroke={INK} strokeWidth="5" />
        <circle cx="84" cy="158" r="11" fill="#E9D45C" {...thin} />
      </g>
    ),
  },

  'mattress-tester': {
    backdrop: '#CFC7E8',
    scene: <Moon />,
    body: <Vest fill="#7B6BB0" trim="#5D4F8C" />,
    head: (
      <g>
        <path d="M96 66 C112 54 144 50 170 56 C184 60 190 68 188 76 C170 88 128 90 104 80 C96 77 92 71 96 66 Z" fill="#4A3F72" {...line} />
        <path d="M188 70 C204 68 212 60 212 48" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    prop: (
      <g>
        <path d="M18 212 C18 188 46 176 78 176 C110 176 138 188 138 212 C138 240 110 254 78 254 C46 254 18 240 18 212 Z" fill="#F3EEFA" {...line} />
        <path d="M44 202 C58 192 98 192 112 202" fill="none" stroke="#B9AEDB" strokeWidth="6" strokeLinecap="round" />
        <g fill={INK} fontFamily="system-ui, sans-serif">
          <text x="206" y="112" fontSize="44">z</text>
          <text x="244" y="78" fontSize="32">z</text>
          <text x="274" y="52" fontSize="22">z</text>
        </g>
      </g>
    ),
  },

  'stand-up-comedian': {
    backdrop: '#C8B9A6',
    scene: (
      <g>
        <Bricks />
        <Spotlight />
      </g>
    ),
    body: <Vest fill="#43392F" trim="#2E2721" />,
    head: (
      <g>
        <path d="M152 132 C162 142 170 154 174 168 L158 174 C152 160 144 148 136 140 Z" fill="#A8323A" {...line} />
        <path d="M142 150 L168 142 L172 160 L148 166 Z" fill="#C4414A" {...thin} />
      </g>
    ),
    prop: (
      <g>
        <path d="M66 276 L66 196" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M66 276 L66 196" stroke="#5A5A5A" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="66" cy="180" rx="20" ry="24" fill="#3C3C3C" {...line} />
        <path d="M34 280 L98 280" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      </g>
    ),
  },

  'search-and-rescue': {
    backdrop: '#FBE4C6',
    scene: <Mountains />,
    body: (
      <g>
        <Vest fill="#E2742C" trim="#B7551A" />
        <path d="M212 132 C250 126 306 140 336 166" fill="none" stroke="#F7E9A8" strokeWidth="11" />
        <path d="M222 184 C258 180 306 190 338 204" fill="none" stroke="#F7E9A8" strokeWidth="11" />
      </g>
    ),
    head: (
      <g transform="translate(0,-11)">
        <path d="M102 50 C106 24 128 12 152 14 C178 16 192 32 190 54 Z" fill="#E2742C" {...line} />
        <path d="M98 50 L194 50 C198 50 198 62 194 62 L98 62 C94 62 94 50 98 50 Z" fill="#B7551A" {...line} />
      </g>
    ),
    prop: (
      <g>
        <ellipse cx="76" cy="216" rx="54" ry="46" fill="none" stroke={INK} strokeWidth="14" />
        <ellipse cx="76" cy="216" rx="54" ry="46" fill="none" stroke="#D8C49A" strokeWidth="8" />
        <ellipse cx="76" cy="216" rx="32" ry="26" fill="none" stroke={INK} strokeWidth="12" />
        <ellipse cx="76" cy="216" rx="32" ry="26" fill="none" stroke="#D8C49A" strokeWidth="7" />
      </g>
    ),
  },

  'night-watchman': {
    backdrop: '#9FB0CC',
    scene: <Moon />,
    body: <Vest fill="#2F3B52" trim="#1F293A" />,
    head: <PeakedCap crown="#2F3B52" band="#1F293A" badge="#C7D3E4" />,
    prop: (
      <g>
        <path d="M96 188 L96 256 C96 264 90 268 82 268 L58 268 C50 268 46 264 46 256 L46 188 Z" fill="#54606F" {...line} />
        <path d="M46 188 L96 188 L116 160 L26 160 Z" fill="#E9D45C" {...line} />
        <path d="M26 160 C14 136 18 110 34 92" fill="none" stroke="#F3E6A0" strokeWidth="9" strokeLinecap="round" />
      </g>
    ),
  },

  'food-critic': {
    backdrop: '#F6E2C7',
    scene: <TableEdge />,
    body: (
      <g>
        <Vest fill="#6E4B74" trim="#523758" />
        <path d="M170 150 C190 142 214 144 228 156 C222 180 206 194 186 194 C174 180 168 164 170 150 Z" fill="#FFFDF7" />
      </g>
    ),
    head: (
      <g transform="translate(0,-11)">
        <path d="M98 44 C102 22 124 10 150 12 C180 14 196 32 192 50 C160 60 124 58 98 44 Z" fill="#3C3C46" {...line} />
        <circle cx="146" cy="10" r="8" fill="#3C3C46" {...thin} />
      </g>
    ),
    prop: (
      <g>
        <circle cx="76" cy="212" r="54" fill="#FFFDF7" {...line} />
        <circle cx="76" cy="212" r="36" fill="none" stroke="#D8C49A" strokeWidth="5" />
        <path d="M24 146 L24 192" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M14 146 L14 166 M34 146 L34 166" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </g>
    ),
  },

  therapist: {
    backdrop: '#D8E7E3',
    scene: <Plant />,
    body: <Vest fill="#5E8C84" trim="#416761" />,
    head: <Specs />,
    prop: (
      <g>
        <rect x="24" y="174" width="104" height="106" rx="9" fill="#F3E7C8" {...line} />
        <g stroke={INK} strokeWidth="4.5" strokeLinecap="round">
          <path d="M42 202 L110 202" />
          <path d="M42 224 L110 224" />
          <path d="M42 246 L86 246" />
        </g>
        <path d="M128 190 L158 158" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <path d="M128 190 L158 158" stroke="#C98A4B" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },

  'demolition-contractor': {
    backdrop: '#F6E1B6',
    scene: <Rubble />,
    body: (
      <g>
        <Vest fill="#E8C33C" trim="#C09C1E" />
        <path d="M214 134 C252 128 306 142 336 168" fill="none" stroke="#FFFDF7" strokeWidth="12" />
      </g>
    ),
    head: (
      <g transform="translate(0,-11)">
        <path d="M102 48 C106 22 128 10 152 12 C178 14 192 30 190 52 Z" fill="#E8A32C" {...line} />
        <path d="M92 48 L200 48 C206 48 206 62 200 62 L92 62 C86 62 86 48 92 48 Z" fill="#C9861A" {...line} />
        <path d="M146 14 L146 48" stroke="#C9861A" strokeWidth="7" />
      </g>
    ),
    prop: (
      <g>
        <path d="M24 274 L96 180" stroke={INK} strokeWidth="17" strokeLinecap="round" />
        <path d="M24 274 L96 180" stroke="#A97B45" strokeWidth="9" strokeLinecap="round" />
        <rect x="76" y="138" width="54" height="46" rx="7" transform="rotate(40 103 161)" fill="#8E949C" {...line} />
      </g>
    ),
  },

  librarian: {
    backdrop: '#E2D8CB',
    scene: <Shelves />,
    body: <Vest fill="#7A6250" trim="#5A4637" />,
    head: <Specs />,
    prop: (
      <g>
        <path d="M14 182 L76 166 L76 274 L14 286 Z" fill="#B4473F" {...line} />
        <path d="M76 166 L138 182 L138 286 L76 274 Z" fill="#C85B50" {...line} />
        <path d="M76 166 L76 274" stroke={INK} strokeWidth="5" />
        <g stroke={INK} strokeWidth="3.6" strokeLinecap="round" opacity="0.6">
          <path d="M28 202 L64 194" />
          <path d="M28 222 L64 214" />
          <path d="M28 242 L64 234" />
          <path d="M88 196 L124 204" />
          <path d="M88 216 L124 224" />
          <path d="M88 236 L124 244" />
        </g>
      </g>
    ),
  },

  'motivational-speaker': {
    backdrop: '#FAD8D8',
    scene: <Stage />,
    body: (
      <g>
        <Vest fill="#B8434C" trim="#8E2F38" />
        <path d="M196 108 C210 150 216 182 220 212 C230 214 242 216 254 216 C244 176 230 136 218 110 Z" fill="#FFFDF7" />
      </g>
    ),
    head: <Headset fill="#8E2F38" />,
    prop: (
      <g>
        <path d="M14 184 L82 160 L82 262 L14 238 Z" fill="#E8B13C" {...line} />
        <path d="M82 160 C112 168 126 188 126 211 C126 234 112 254 82 262 Z" fill="#F0C76A" {...line} />
        <g stroke={INK} strokeWidth="5.5" strokeLinecap="round">
          <path d="M142 170 C158 163 174 163 188 170" />
          <path d="M146 202 C164 199 180 199 196 202" />
        </g>
      </g>
    ),
  },
}

const FALLBACK: JobArt = { backdrop: '#DFE4EA' }

export function artFor(jobId: string): JobArt {
  return JOB_ART[jobId] ?? FALLBACK
}
