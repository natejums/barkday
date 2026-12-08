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

/* --- more scenery ------------------------------------------------- */

function Water() {
  return (
    <g>
      <rect x="0" y="196" width="400" height="104" fill="#5FA8D3" opacity="0.3" />
      <g fill="none" stroke="#2E6F9E" strokeWidth="5" strokeLinecap="round" opacity="0.35">
        <path d="M10 214 C40 204 70 224 100 214 C130 204 160 224 190 214" />
        <path d="M210 230 C240 220 270 240 300 230 C330 220 360 240 390 230" />
      </g>
    </g>
  )
}

function Clouds() {
  return (
    <g fill="#FFFFFF" opacity="0.55">
      <ellipse cx="80" cy="58" rx="46" ry="26" />
      <ellipse cx="120" cy="64" rx="34" ry="20" />
      <ellipse cx="300" cy="44" rx="38" ry="22" />
      <ellipse cx="340" cy="50" rx="28" ry="17" />
    </g>
  )
}

function TrackLanes() {
  return (
    <g stroke="#FFFFFF" strokeWidth="5" opacity="0.5">
      <path d="M0 252 L400 236" />
      <path d="M0 274 L400 258" />
      <path d="M0 296 L400 280" />
    </g>
  )
}

function Rails() {
  return (
    <g opacity="0.16" fill={INK}>
      <rect x="0" y="252" width="400" height="8" />
      <rect x="0" y="278" width="400" height="8" />
      {[10, 70, 130, 190, 250, 310, 370].map((x) => (
        <rect key={x} x={x} y="244" width="16" height="50" />
      ))}
    </g>
  )
}

function Skyline() {
  return (
    <g opacity="0.12" fill={INK}>
      <rect x="10" y="90" width="58" height="156" />
      <rect x="78" y="46" width="48" height="200" />
      <rect x="286" y="70" width="52" height="176" />
      <rect x="346" y="110" width="44" height="136" />
    </g>
  )
}

function Soil() {
  return (
    <g opacity="0.16" fill={INK}>
      <path d="M0 250 C60 236 120 262 190 248 C260 234 330 262 400 248 L400 300 L0 300 Z" />
    </g>
  )
}

function DiscoBeams() {
  return (
    <g opacity="0.22">
      <path d="M200 -20 L60 250 L140 250 Z" fill="#FF6FB5" />
      <path d="M200 -20 L200 250 L280 250 Z" fill="#5FD0FF" />
      <path d="M200 -20 L340 250 L390 250 Z" fill="#FFE066" />
    </g>
  )
}

function BedScene() {
  return (
    <g opacity="0.16" fill={INK}>
      <rect x="20" y="196" width="360" height="54" rx="12" />
      <rect x="20" y="146" width="44" height="104" rx="10" />
    </g>
  )
}

/* --- more headgear ------------------------------------------------ */

function Beanie({ fill, trim }: { fill: string; trim: string }) {
  return (
    <g transform="translate(0,-11)">
      <path d="M104 52 C108 24 130 12 152 14 C176 16 190 32 190 54 Z" fill={fill} {...line} />
      <path d="M100 48 L194 48 C198 48 198 62 194 62 L100 62 C96 62 96 48 100 48 Z" fill={trim} {...line} />
      <circle cx="148" cy="12" r="10" fill={trim} {...thin} />
    </g>
  )
}

function ChefHat() {
  return (
    <g transform="translate(0,-6)">
      <path d="M98 54 C88 34 100 18 122 16 C132 6 160 6 170 16 C192 18 204 34 194 54 Z" fill="#FFFDF7" {...line} />
      <path d="M100 50 L194 50 C198 50 198 64 194 64 L100 64 C96 64 96 50 100 50 Z" fill="#EFE7D8" {...line} />
    </g>
  )
}

function Visor({ fill }: { fill: string }) {
  return (
    <g transform="translate(0,-9)">
      <path d="M100 50 L194 50 C198 50 198 62 194 62 L100 62 C96 62 96 50 100 50 Z" fill={fill} {...line} />
      <path d="M100 56 C80 58 66 64 58 76 C74 84 96 82 108 70 Z" fill={fill} {...line} />
    </g>
  )
}

function Goggles({ fill }: { fill: string }) {
  return (
    <g>
      <path d="M138 70 C156 66 174 62 186 56" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="119" cy="73" rx="22" ry="18" fill={fill} fillOpacity="0.5" stroke={INK} strokeWidth="5" />
    </g>
  )
}

function Mortarboard() {
  return (
    <g transform="translate(0,-13)">
      <path d="M104 50 C108 30 128 20 148 22 C170 24 184 36 184 52 Z" fill="#2E2A3C" {...line} />
      <path d="M66 44 L148 20 L228 44 L148 68 Z" fill="#413B55" {...line} />
      <path d="M216 48 L216 84" fill="none" stroke="#E8B13C" strokeWidth="5" strokeLinecap="round" />
      <circle cx="216" cy="88" r="7" fill="#E8B13C" {...thin} />
    </g>
  )
}

/* --- more garments ------------------------------------------------ */

/** An apron: lighter than a vest, with a neck strap. */
function Apron({ fill, trim }: { fill: string; trim: string }) {
  return (
    <g>
      <path d="M200 120 C236 114 298 126 328 150 C340 168 342 190 334 208 C312 220 258 222 218 214 C214 186 206 148 200 120 Z" fill={fill} />
      <path d="M232 126 C262 122 300 134 324 154" fill="none" stroke={trim} strokeWidth="8" />
      <path d="M204 126 C216 164 220 190 222 214" fill="none" stroke={trim} strokeWidth="9" />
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

  lifeguard: {
    backdrop: '#CFE9F6',
    scene: <Water />,
    body: <Vest fill="#D8453F" trim="#A82E2A" />,
    head: <Visor fill="#D8453F" />,
    prop: (
      <g>
        <circle cx="76" cy="212" r="52" fill="#D8453F" stroke={INK} strokeWidth="6" />
        <circle cx="76" cy="212" r="26" fill="#CFE9F6" stroke={INK} strokeWidth="6" />
        <g fill="#FFFDF7">
          <path d="M48 180 L62 170 L72 184 L58 194 Z" />
          <path d="M104 244 L90 254 L80 240 L94 230 Z" />
        </g>
      </g>
    ),
  },

  archaeologist: {
    backdrop: '#E5D9C2',
    scene: <Soil />,
    body: <Vest fill="#9A8A5E" trim="#6F6238" />,
    head: <Beanie fill="#B9A472" trim="#8E7C4E" />,
    prop: (
      <g>
        <path d="M44 272 L44 196" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M44 272 L44 196" stroke="#A97B45" strokeWidth="6" strokeLinecap="round" />
        <path d="M24 196 L64 196 L52 150 L36 150 Z" fill="#9EA4AC" {...line} />
        <ellipse cx="110" cy="248" rx="36" ry="30" fill="#C3864E" {...line} />
        <path d="M94 226 L126 226" stroke={INK} strokeWidth="5" />
      </g>
    ),
  },

  locksmith: {
    backdrop: '#D7DCE4',
    scene: <Doorway />,
    body: <Vest fill="#5C6672" trim="#3F4852" />,
    head: <Goggles fill="#B9D4E8" />,
    prop: (
      <g>
        <circle cx="62" cy="196" r="40" fill="none" stroke={INK} strokeWidth="18" />
        <circle cx="62" cy="196" r="40" fill="none" stroke="#E0B13C" strokeWidth="10" />
        <path d="M62 236 L62 282" stroke={INK} strokeWidth="18" strokeLinecap="round" />
        <path d="M62 236 L62 282" stroke="#E0B13C" strokeWidth="10" strokeLinecap="round" />
        <path d="M62 258 L92 258 M62 276 L86 276" stroke="#E0B13C" strokeWidth="10" strokeLinecap="round" />
      </g>
    ),
  },

  baker: {
    backdrop: '#F6E6CC',
    scene: <Shelves />,
    body: <Apron fill="#FFFDF7" trim="#D9CBB2" />,
    head: <ChefHat />,
    prop: (
      <g>
        <ellipse cx="78" cy="236" rx="60" ry="38" fill="#C98A4B" {...line} />
        <g stroke={INK} strokeWidth="4.5" strokeLinecap="round">
          <path d="M50 220 L66 206" />
          <path d="M74 218 L90 204" />
          <path d="M98 222 L112 210" />
        </g>
        <path d="M24 172 L132 172" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M34 172 L122 172" stroke="#E0C08A" strokeWidth="8" strokeLinecap="round" />
      </g>
    ),
  },

  'nightclub-dj': {
    backdrop: '#D9CBF0',
    scene: <DiscoBeams />,
    body: <Vest fill="#5B3F8E" trim="#3F2B66" />,
    head: <Headset fill="#3F2B66" />,
    prop: (
      <g>
        <rect x="16" y="198" width="124" height="74" rx="10" fill="#3C3C46" {...line} />
        <circle cx="62" cy="234" r="26" fill="#1F1F28" stroke={INK} strokeWidth="5" />
        <circle cx="62" cy="234" r="7" fill="#E8B13C" />
        <rect x="100" y="216" width="30" height="42" rx="5" fill="#5A5A66" {...thin} />
        <path d="M106 248 L124 226" stroke="#FFFDF7" strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },

  'window-cleaner': {
    backdrop: '#CFE1F6',
    scene: <Skyline />,
    body: <Vest fill="#2F7FBF" trim="#1F5C8E" />,
    prop: (
      <g>
        <path d="M60 272 L96 164" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M60 272 L96 164" stroke="#A97B45" strokeWidth="6" strokeLinecap="round" />
        <rect x="72" y="140" width="56" height="22" rx="6" transform="rotate(-18 100 151)" fill="#5FD0FF" {...line} />
        <path d="M16 230 L16 276 C16 282 20 286 28 286 L56 286 C64 286 68 282 68 276 L68 230 Z" fill="#8E949C" {...line} />
        <ellipse cx="42" cy="230" rx="26" ry="9" fill="#BFE6F6" {...thin} />
      </g>
    ),
  },

  journalist: {
    backdrop: '#E0DAC8',
    scene: <Windows />,
    body: <Vest fill="#7A6250" trim="#5A4637" />,
    head: <PeakedCap crown="#7A6250" band="#5A4637" badge="#E8E2D2" />,
    prop: (
      <g>
        <rect x="16" y="188" width="124" height="94" rx="7" fill="#FFFDF7" {...line} />
        <rect x="28" y="200" width="48" height="34" rx="4" fill="#C7C0B0" {...thin} />
        <g stroke={INK} strokeWidth="4" strokeLinecap="round">
          <path d="M86 206 L130 206" />
          <path d="M86 222 L130 222" />
          <path d="M28 248 L130 248" />
          <path d="M28 264 L112 264" />
        </g>
      </g>
    ),
  },

  'head-of-sales': {
    backdrop: '#DCEBD8',
    scene: <Whiteboard />,
    body: (
      <g>
        <Vest fill="#2F7A54" trim="#1F5639" />
        <path d="M196 108 C210 150 216 182 220 212 C230 214 242 216 254 216 C244 176 230 136 218 110 Z" fill="#FFFDF7" />
      </g>
    ),
    prop: (
      <g>
        <rect x="18" y="206" width="118" height="78" rx="9" fill="#8A6A44" {...line} />
        <rect x="62" y="194" width="30" height="16" rx="6" fill="#6A4F30" {...thin} />
        <path d="M18 240 L136 240" stroke={INK} strokeWidth="4.5" />
        <path d="M26 182 L58 150 L82 170 L124 126" fill="none" stroke="#2F7A54" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M104 126 L126 124 L124 146" fill="none" stroke="#2F7A54" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
  },

  'structural-engineer': {
    backdrop: '#DCE4EE',
    scene: <Whiteboard />,
    body: <Vest fill="#4D5A6B" trim="#36414E" />,
    head: (
      <g transform="translate(0,-11)">
        <path d="M102 48 C106 22 128 10 152 12 C178 14 192 30 190 52 Z" fill="#E8C33C" {...line} />
        <path d="M92 48 L200 48 C206 48 206 62 200 62 L92 62 C86 62 86 48 92 48 Z" fill="#C09C1E" {...line} />
      </g>
    ),
    prop: (
      <g>
        <rect x="14" y="186" width="128" height="88" rx="8" fill="#5A86B8" {...line} />
        <g stroke="#FFFDF7" strokeWidth="4" opacity="0.9">
          <path d="M30 206 L126 206" />
          <path d="M30 230 L96 230" />
          <path d="M30 254 L126 254" />
          <path d="M60 196 L60 264" />
        </g>
        <path d="M14 160 L142 160" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M14 160 L142 160" stroke="#9EA4AC" strokeWidth="7" strokeLinecap="round" />
      </g>
    ),
  },

  sprinter: {
    backdrop: '#F7DCC8',
    scene: <TrackLanes />,
    body: <Vest fill="#E2572C" trim="#B23A16" />,
    prop: (
      <g>
        <path d="M60 148 L60 196" stroke="#2F7FBF" strokeWidth="12" strokeLinecap="round" />
        <circle cx="60" cy="226" r="38" fill="#E8B13C" stroke={INK} strokeWidth="6" />
        <circle cx="60" cy="226" r="23" fill="#F0C76A" stroke={INK} strokeWidth="4" />
        <path d="M60 212 L64 222 L75 222 L66 229 L69 240 L60 233 L51 240 L54 229 L45 222 L56 222 Z" fill={INK} />
      </g>
    ),
  },

  'train-conductor': {
    backdrop: '#D6DEE8',
    scene: <Rails />,
    body: <Vest fill="#2E3E5C" trim="#1E2B42" />,
    head: <PeakedCap crown="#2E3E5C" band="#1E2B42" badge="#E8B13C" />,
    prop: (
      <g>
        <path d="M70 148 C70 136 82 130 82 142" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <rect x="42" y="150" width="60" height="22" rx="7" fill="#5A5A66" {...line} />
        <rect x="36" y="172" width="72" height="72" rx="9" fill="#E8B13C" {...line} />
        <rect x="52" y="188" width="40" height="40" rx="5" fill="#FFF3CC" {...thin} />
        <rect x="42" y="244" width="60" height="20" rx="7" fill="#5A5A66" {...line} />
      </g>
    ),
  },

  'kindergarten-teacher': {
    backdrop: '#FBE3EE',
    scene: <Plant />,
    body: <Apron fill="#E07FA8" trim="#B85A82" />,
    prop: (
      <g>
        <rect x="22" y="222" width="56" height="56" rx="8" fill="#E2572C" {...line} />
        <rect x="82" y="222" width="56" height="56" rx="8" fill="#2F7FBF" {...line} />
        <rect x="52" y="164" width="56" height="56" rx="8" fill="#E8B13C" {...line} />
        <g fill={INK} fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="30" textAnchor="middle">
          <text x="50" y="260">A</text>
          <text x="110" y="260">C</text>
          <text x="80" y="202">B</text>
        </g>
      </g>
    ),
  },

  archivist: {
    backdrop: '#E3DCD0',
    scene: <Shelves />,
    body: <Vest fill="#6E6A62" trim="#4F4C46" />,
    head: <Specs />,
    prop: (
      <g>
        <rect x="18" y="194" width="124" height="88" rx="7" fill="#C9A978" {...line} />
        <rect x="18" y="194" width="124" height="22" rx="7" fill="#A98B5E" {...line} />
        <rect x="56" y="230" width="48" height="24" rx="5" fill="#FFFDF7" {...thin} />
        <g stroke={INK} strokeWidth="3.6">
          <path d="M64 240 L96 240" />
          <path d="M64 248 L88 248" />
        </g>
      </g>
    ),
  },

  sommelier: {
    backdrop: '#E8D5DC',
    scene: <TableEdge />,
    body: (
      <g>
        <Vest fill="#6E2F44" trim="#4E1F30" />
        <path d="M170 150 C190 142 214 144 228 156 C222 180 206 194 186 194 C174 180 168 164 170 150 Z" fill="#FFFDF7" />
      </g>
    ),
    prop: (
      <g>
        <path d="M26 146 C26 188 40 212 58 216 C76 212 90 188 90 146 Z" fill="#7E2E46" fillOpacity="0.6" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <path d="M26 176 C40 170 76 170 90 176" fill="none" stroke={INK} strokeWidth="4" opacity="0.4" />
        <path d="M58 216 L58 262" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <path d="M30 268 L86 268" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <rect x="104" y="150" width="36" height="124" rx="10" fill="#3F5C3A" {...line} />
        <rect x="112" y="128" width="20" height="28" rx="5" fill="#3F5C3A" {...thin} />
      </g>
    ),
  },

  'close-protection': {
    backdrop: '#C9D0DA',
    scene: <Doorway />,
    body: (
      <g>
        <Vest fill="#2B2E36" trim="#1A1C22" />
        <path d="M196 108 C210 150 216 182 220 212 C228 213 238 215 248 215 C240 178 228 138 216 110 Z" fill="#FFFDF7" />
      </g>
    ),
    head: (
      <g>
        <path d="M101 70 C110 62 130 62 139 71 C130 82 110 82 101 70 Z" fill="#2B2E36" {...thin} />
        <path d="M139 68 C154 64 168 58 178 50" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M178 50 C186 56 188 66 184 76" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    prop: (
      <g>
        <rect x="24" y="196" width="112" height="78" rx="9" fill="#2B2E36" {...line} />
        <rect x="64" y="184" width="32" height="16" rx="6" fill="#1A1C22" {...thin} />
        <path d="M24 234 L136 234" stroke="#5A5F6B" strokeWidth="5" />
        <circle cx="80" cy="234" r="9" fill="#C9A94E" {...thin} />
      </g>
    ),
  },

  'door-supervisor': {
    backdrop: '#D4CFE0',
    scene: <Doorway />,
    body: <Vest fill="#28262E" trim="#17161B" />,
    prop: (
      <g>
        <path d="M44 272 L44 180" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M44 272 L44 180" stroke="#C9A94E" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="44" cy="172" rx="16" ry="13" fill="#C9A94E" {...line} />
        <ellipse cx="44" cy="276" rx="30" ry="10" fill="#C9A94E" {...line} />
        <path d="M58 188 C96 206 118 206 150 190" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
        <path d="M58 188 C96 206 118 206 150 190" fill="none" stroke="#9E2B45" strokeWidth="8" strokeLinecap="round" />
      </g>
    ),
  },

  'air-traffic-controller': {
    backdrop: '#CFE1F6',
    scene: <Clouds />,
    body: <Vest fill="#2F7A7A" trim="#1E5656" />,
    head: <Headset fill="#1E5656" />,
    prop: (
      <g>
        <circle cx="76" cy="220" r="58" fill="#13331F" stroke={INK} strokeWidth="6" />
        <g fill="none" stroke="#5FE08A" strokeWidth="3.5" opacity="0.85">
          <circle cx="76" cy="220" r="42" />
          <circle cx="76" cy="220" r="24" />
          <path d="M76 220 L76 162" />
          <path d="M18 220 L134 220" />
        </g>
        <path d="M76 220 L118 186" stroke="#5FE08A" strokeWidth="6" strokeLinecap="round" />
        <circle cx="104" cy="196" r="6" fill="#B6FFCF" />
      </g>
    ),
  },

  'estate-agent': {
    backdrop: '#DEE9D6',
    scene: <Windows />,
    body: (
      <g>
        <Vest fill="#3A5A8E" trim="#27406A" />
        <path d="M196 108 C210 150 216 182 220 212 C228 213 238 215 248 215 C240 178 228 138 216 110 Z" fill="#C94A4A" />
      </g>
    ),
    prop: (
      <g>
        <path d="M34 282 L34 170" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <path d="M34 282 L34 170" stroke="#9EA4AC" strokeWidth="6" strokeLinecap="round" />
        <rect x="26" y="150" width="116" height="70" rx="8" fill="#FFFDF7" {...line} />
        <g fill={INK} fontFamily="system-ui, sans-serif" fontWeight="700" textAnchor="middle">
          <text x="84" y="182" fontSize="26">FOR</text>
          <text x="84" y="208" fontSize="26">SALE</text>
        </g>
      </g>
    ),
  },

  'chief-mischief-officer': {
    backdrop: '#F6DCC8',
    scene: <TableEdge />,
    body: <Vest fill="#D9742C" trim="#A84F18" />,
    prop: (
      <g>
        <path d="M34 262 C34 226 50 206 50 184 L92 184 C92 206 108 226 108 262 Z" fill="#6E8FBF" transform="rotate(-24 71 223)" {...line} />
        <g fill="#6E8FBF" stroke={INK} strokeWidth="4">
          <path d="M112 252 L128 240 L136 256 L120 266 Z" />
          <path d="M24 268 L40 258 L46 272 L30 280 Z" />
        </g>
        <g stroke={INK} strokeWidth="4" strokeLinecap="round">
          <path d="M96 150 L104 136" />
          <path d="M116 162 L132 156" />
        </g>
      </g>
    ),
  },

  'safety-inspector': {
    backdrop: '#F6E9C0',
    scene: <Rubble />,
    body: (
      <g>
        <Vest fill="#E8C33C" trim="#C09C1E" />
        <path d="M214 134 C252 128 306 142 336 168" fill="none" stroke="#FFFDF7" strokeWidth="12" />
      </g>
    ),
    head: (
      <g transform="translate(0,-11)">
        <path d="M102 48 C106 22 128 10 152 12 C178 14 192 30 190 52 Z" fill="#FFFDF7" {...line} />
        <path d="M92 48 L200 48 C206 48 206 62 200 62 L92 62 C86 62 86 48 92 48 Z" fill="#D9CBB2" {...line} />
      </g>
    ),
    prop: (
      <g>
        <path d="M20 276 L62 170 L104 276 Z" fill="#E2572C" {...line} />
        <path d="M38 240 L86 240" stroke="#FFFDF7" strokeWidth="9" />
        <ellipse cx="62" cy="278" rx="48" ry="10" fill="#E2572C" {...line} />
        <rect x="100" y="196" width="46" height="60" rx="6" fill="#C9A978" {...line} />
        <g stroke={INK} strokeWidth="3.6" strokeLinecap="round">
          <path d="M110 214 L136 214" />
          <path d="M110 228 L136 228" />
        </g>
      </g>
    ),
  },

  'massage-therapist': {
    backdrop: '#DCE9E4',
    scene: <Plant />,
    body: <Apron fill="#7FA89C" trim="#5A8077" />,
    prop: (
      <g>
        <rect x="18" y="214" width="124" height="40" rx="20" fill="#FFFDF7" {...line} />
        <path d="M60 214 L60 254 M100 214 L100 254" stroke="#D9CBB2" strokeWidth="5" />
        <g fill="#5A5F6B" stroke={INK} strokeWidth="4">
          <ellipse cx="48" cy="276" rx="24" ry="13" />
          <ellipse cx="94" cy="272" rx="19" ry="10" />
          <ellipse cx="124" cy="280" rx="14" ry="8" />
        </g>
      </g>
    ),
  },

  'toy-tester': {
    backdrop: '#E6DCF0',
    scene: <Spotlight />,
    body: <Vest fill="#7B5BB0" trim="#5A3F8C" />,
    head: <Goggles fill="#D8C8F0" />,
    prop: (
      <g>
        <ellipse cx="68" cy="232" rx="44" ry="34" fill="#E2572C" {...line} />
        <path d="M68 198 C56 210 56 254 68 266" fill="none" stroke={INK} strokeWidth="5" />
        <g fill="#E2572C" stroke={INK} strokeWidth="4">
          <path d="M122 190 L146 178 L152 198 L128 208 Z" />
          <path d="M18 262 L40 252 L46 272 L22 280 Z" />
        </g>
        <circle cx="110" cy="248" r="13" fill="#FFFDF7" {...thin} />
      </g>
    ),
  },

  'house-painter': {
    backdrop: '#E6E0D2',
    scene: <Windows />,
    body: (
      <g>
        <Vest fill="#EFE7D8" trim="#CFC4AE" />
        <g fill="#2F7FBF">
          <circle cx="246" cy="150" r="11" />
          <circle cx="292" cy="186" r="8" />
          <circle cx="314" cy="146" r="7" />
          <circle cx="226" cy="190" r="6" />
        </g>
      </g>
    ),
    head: <Beanie fill="#EFE7D8" trim="#CFC4AE" />,
    prop: (
      <g>
        <path d="M96 268 L96 170" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <path d="M96 268 L96 170" stroke="#A97B45" strokeWidth="6" strokeLinecap="round" />
        <rect x="74" y="140" width="48" height="30" rx="8" fill="#2F7FBF" {...line} />
        <path d="M16 212 L16 272 C16 280 22 284 32 284 L60 284 C70 284 76 280 76 272 L76 212 Z" fill="#9EA4AC" {...line} />
        <ellipse cx="46" cy="212" rx="30" ry="11" fill="#2F7FBF" {...line} />
      </g>
    ),
  },

  mediator: {
    backdrop: '#DDE6E2',
    scene: <Plant />,
    body: <Vest fill="#5F8A7E" trim="#416158" />,
    prop: (
      <g>
        <rect x="16" y="214" width="52" height="56" rx="7" fill="#C9A978" {...line} />
        <rect x="90" y="214" width="52" height="56" rx="7" fill="#C9A978" {...line} />
        <path d="M24 214 L24 180 L60 180 L60 214" fill="none" stroke={INK} strokeWidth="5" />
        <path d="M98 214 L98 180 L134 180 L134 214" fill="none" stroke={INK} strokeWidth="5" />
        <circle cx="79" cy="162" r="18" fill="#E8B13C" {...line} />
        <path d="M79 144 L79 134" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
  },

  courier: {
    backdrop: '#F6DFC8',
    scene: <Skyline />,
    body: <Vest fill="#D9742C" trim="#A84F18" />,
    head: <Beanie fill="#D9742C" trim="#A84F18" />,
    prop: (
      <g>
        <rect x="18" y="194" width="124" height="90" rx="8" fill="#C9A978" {...line} />
        <path d="M80 194 L80 284" stroke={INK} strokeWidth="5" />
        <path d="M18 234 L142 234" stroke={INK} strokeWidth="5" />
        <rect x="52" y="208" width="56" height="26" rx="4" fill="#FFFDF7" {...thin} />
        <path d="M62 222 L98 222" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  },

  professor: {
    backdrop: '#DED6C8',
    scene: <Shelves />,
    body: <Vest fill="#6E5A42" trim="#4E3F2C" />,
    head: <Mortarboard />,
    prop: (
      <g>
        <rect x="20" y="238" width="120" height="24" rx="5" fill="#B4473F" {...line} />
        <rect x="28" y="212" width="104" height="26" rx="5" fill="#3A5A8E" {...line} />
        <rect x="36" y="186" width="88" height="26" rx="5" fill="#3F5C3A" {...line} />
        <rect x="44" y="262" width="92" height="22" rx="5" fill="#8A6A44" {...line} />
      </g>
    ),
  },

  barista: {
    backdrop: '#E4D7C8',
    scene: <Shelves />,
    body: <Apron fill="#6E5440" trim="#4C392A" />,
    head: <Visor fill="#4C392A" />,
    prop: (
      <g>
        <path d="M26 200 L140 200 L128 268 C127 276 120 280 110 280 L56 280 C46 280 39 276 38 268 Z" fill="#FFFDF7" {...line} />
        <path d="M30 220 L136 220" stroke="#C9A978" strokeWidth="6" />
        <path d="M140 212 C162 212 166 240 142 244" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
        <g stroke={INK} strokeWidth="5" strokeLinecap="round" opacity="0.5">
          <path d="M60 182 C54 170 66 162 60 150" />
          <path d="M100 182 C94 170 106 162 100 150" />
        </g>
      </g>
    ),
  },

  landscaper: {
    backdrop: '#D9E6CF',
    scene: <Soil />,
    body: <Vest fill="#3F6B36" trim="#2A4C23" />,
    head: <Beanie fill="#3F6B36" trim="#2A4C23" />,
    prop: (
      <g>
        <path d="M60 162 L60 230" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M60 162 L60 230" stroke="#A97B45" strokeWidth="6" strokeLinecap="round" />
        <path d="M38 230 L82 230 L74 282 L46 282 Z" fill="#9EA4AC" {...line} />
        <path d="M44 150 L76 150" stroke={INK} strokeWidth="10" strokeLinecap="round" />
        <g fill="#3F6B36" stroke={INK} strokeWidth="4">
          <path d="M118 272 C100 262 100 236 118 228 C126 244 126 260 118 272 Z" />
          <path d="M120 272 C138 262 138 236 120 228 C112 244 112 260 120 272 Z" />
        </g>
      </g>
    ),
  },

  'mountain-guide': {
    backdrop: '#D4E2EC',
    scene: <Mountains />,
    body: <Vest fill="#C4443C" trim="#92291F" />,
    head: <Beanie fill="#C4443C" trim="#92291F" />,
    prop: (
      <g>
        <path d="M40 282 L72 160" stroke={INK} strokeWidth="12" strokeLinecap="round" />
        <path d="M40 282 L72 160" stroke="#A97B45" strokeWidth="6" strokeLinecap="round" />
        <path d="M44 148 C62 142 86 150 96 166 L72 160 Z" fill="#9EA4AC" {...line} />
        <ellipse cx="96" cy="250" rx="40" ry="26" fill="none" stroke={INK} strokeWidth="13" />
        <ellipse cx="96" cy="250" rx="40" ry="26" fill="none" stroke="#E8B13C" strokeWidth="7" />
      </g>
    ),
  },

  'sleep-researcher': {
    backdrop: '#D8D2EC',
    scene: (
      <g>
        <Moon />
        <BedScene />
      </g>
    ),
    body: <Vest fill="#6E5FA8" trim="#4D4180" />,
    head: (
      <g>
        <path d="M96 66 C112 54 144 50 170 56 C184 60 190 68 188 76 C170 88 128 90 104 80 C96 77 92 71 96 66 Z" fill="#4A3F72" {...line} />
        <path d="M188 70 C204 68 212 60 212 48" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    ),
    prop: (
      <g>
        <circle cx="74" cy="222" r="52" fill="#FFFDF7" {...line} />
        <g stroke={INK} strokeWidth="6" strokeLinecap="round">
          <path d="M74 222 L74 188" />
          <path d="M74 222 L98 236" />
        </g>
        <path d="M44 178 L28 160 M104 178 L120 160" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <g fill={INK} fontFamily="system-ui, sans-serif">
          <text x="206" y="118" fontSize="42">z</text>
          <text x="244" y="84" fontSize="30">z</text>
        </g>
      </g>
    ),
  },

  'antiques-dealer': {
    backdrop: '#E6DCC8',
    scene: <Shelves />,
    body: <Vest fill="#6E2F3C" trim="#4C1D27" />,
    head: <Specs />,
    prop: (
      <g>
        <path d="M58 158 L58 176 C34 190 26 216 34 242 C42 268 66 282 88 282 C110 282 134 268 142 242 C150 216 142 190 118 176 L118 158 Z" fill="#3F6B7A" {...line} />
        <path d="M46 158 L130 158" stroke={INK} strokeWidth="9" strokeLinecap="round" />
        <g stroke="#9ED0DC" strokeWidth="5" fill="none" opacity="0.8">
          <path d="M48 224 C64 214 112 214 128 224" />
          <path d="M52 250 C68 242 108 242 124 250" />
        </g>
      </g>
    ),
  },

  'professional-organiser': {
    backdrop: '#DCE6EC',
    scene: <Shelves />,
    body: <Vest fill="#3F7A8E" trim="#275665" />,
    prop: (
      <g>
        <rect x="16" y="222" width="58" height="58" rx="7" fill="#C9A978" {...line} />
        <rect x="84" y="222" width="58" height="58" rx="7" fill="#C9A978" {...line} />
        <rect x="50" y="160" width="58" height="58" rx="7" fill="#C9A978" {...line} />
        <g fill="#FFFDF7" stroke={INK} strokeWidth="3.4">
          <rect x="26" y="238" width="38" height="16" rx="3" />
          <rect x="94" y="238" width="38" height="16" rx="3" />
          <rect x="60" y="176" width="38" height="16" rx="3" />
        </g>
      </g>
    ),
  },

  'yoga-instructor': {
    backdrop: '#E2E6DC',
    scene: <Plant />,
    body: <Vest fill="#7F9A6E" trim="#5C7450" />,
    prop: (
      <g>
        <rect x="20" y="206" width="118" height="66" rx="33" fill="#9A7FB0" {...line} />
        <circle cx="53" cy="239" r="22" fill="#B59AC8" stroke={INK} strokeWidth="5" />
        <circle cx="53" cy="239" r="8" fill="#E2E6DC" stroke={INK} strokeWidth="4" />
        <path d="M30 184 C44 170 70 170 84 184" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      </g>
    ),
  },

  'weather-forecaster': {
    backdrop: '#CFD9E8',
    scene: <Clouds />,
    body: <Vest fill="#36618E" trim="#23456A" />,
    prop: (
      <g>
        <ellipse cx="52" cy="196" rx="34" ry="26" fill="#FFFDF7" {...line} />
        <ellipse cx="94" cy="202" rx="40" ry="30" fill="#FFFDF7" {...line} />
        <ellipse cx="70" cy="180" rx="30" ry="24" fill="#FFFDF7" {...line} />
        <path d="M78 224 L58 258 L80 258 L62 288" fill="none" stroke="#E8B13C" strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" />
        <g stroke="#5FA8D3" strokeWidth="6" strokeLinecap="round">
          <path d="M30 234 L22 256" />
          <path d="M112 236 L104 258" />
        </g>
      </g>
    ),
  },

  'content-creator': {
    backdrop: '#F6D8E4',
    scene: <Spotlight />,
    body: <Vest fill="#C4487E" trim="#962F5C" />,
    prop: (
      <g>
        <circle cx="76" cy="186" r="52" fill="none" stroke={INK} strokeWidth="13" />
        <circle cx="76" cy="186" r="52" fill="none" stroke="#FFF3B8" strokeWidth="7" />
        <rect x="52" y="160" width="48" height="84" rx="9" fill="#2F3B46" {...line} />
        <rect x="59" y="169" width="34" height="62" rx="4" fill="#9FD9F6" {...thin} />
        <path d="M76 244 L76 274 M76 274 L52 288 M76 274 L100 288" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </g>
    ),
  },
}

const FALLBACK: JobArt = { backdrop: '#DFE4EA' }

export function artFor(jobId: string): JobArt {
  return JOB_ART[jobId] ?? FALLBACK
}
