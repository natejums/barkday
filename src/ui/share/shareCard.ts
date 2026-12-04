/**
 * The picture people actually share.
 *
 * Every social app that takes a "share to story" wants a tall frame: Instagram
 * stories and reels, TikTok, Facebook and Snapchat all use 9:16, and a 9:16
 * image dropped into a feed post still crops politely. So there is one size
 * here, 1080x1920, and the share sheet hands the same file to whichever app
 * the person picks.
 *
 * The card is built as an SVG string and rasterised to PNG in the browser.
 * Building it as a string rather than from live DOM keeps it testable, keeps
 * it independent of whatever the page happens to look like, and means no
 * external fonts or images — which is also what stops the canvas being
 * tainted when we rasterise it.
 */

export const SHARE_WIDTH = 1080
export const SHARE_HEIGHT = 1920

export interface ShareFact {
  label: string
  value: string
}

export interface ShareCard {
  /** Small line above the headline: "Rufus is about", "Rufus is a…". */
  eyebrow: string
  /** The thing people are sharing. Kept short. */
  headline: string
  /** Trails the headline in smaller type: "human years old". */
  headlineNote?: string
  /** One sentence under the headline. */
  subline?: string
  /** Up to three stat tiles along the bottom. */
  facts?: readonly ShareFact[]
  /** Background wash. */
  accent?: string
  /**
   * Inner markup of an illustration drawn in a 400x300 box — the job mascot,
   * serialised from the page. Omitted for the calculators.
   */
  artInner?: string
}

const INK = '#1A1714'
const MUTED = '#6B625A'
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/**
 * Greedy wrap by character budget. SVG text does not wrap on its own, and a
 * real measurement pass would need a layout engine we do not have here.
 */
export function wrapText(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word
    if (candidate.length <= maxChars || !line) {
      line = candidate
    } else {
      lines.push(line)
      line = word
      if (lines.length === maxLines) break
    }
  }
  if (line && lines.length < maxLines) lines.push(line)
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    const last = lines[maxLines - 1]!
    lines[maxLines - 1] = `${last.replace(/[.,;:]$/, '')}…`
  }
  return lines
}

/** Long titles get smaller type rather than running off the card. */
function headlineSize(headline: string): number {
  if (headline.length > 26) return 86
  if (headline.length > 18) return 104
  if (headline.length > 11) return 128
  return 168
}

function tspans(lines: readonly string[], x: number, y: number, lineHeight: number): string {
  return lines
    .map((l, i) => `<tspan x="${x}" y="${y + i * lineHeight}">${escapeXml(l)}</tspan>`)
    .join('')
}

export function buildShareSvg(card: ShareCard): string {
  const accent = card.accent ?? '#CFE1F6'
  const hasArt = Boolean(card.artInner)
  const cx = SHARE_WIDTH / 2

  const hSize = headlineSize(card.headline)
  const headLines = wrapText(card.headline, Math.max(10, Math.floor(1900 / hSize)), 2)
  const subLines = card.subline ? wrapText(card.subline, 42, 3) : []
  const facts = (card.facts ?? []).slice(0, 3)

  const parts: string[] = []

  parts.push(`<rect width="${SHARE_WIDTH}" height="${SHARE_HEIGHT}" fill="${accent}"/>`)
  parts.push(
    `<rect x="48" y="48" width="${SHARE_WIDTH - 96}" height="${SHARE_HEIGHT - 96}" rx="56" fill="#FFFDF8"/>`,
  )

  // Wordmark
  parts.push(
    `<g transform="translate(${cx - 150} 150)">` +
      `<g fill="#2A78D6" transform="scale(2.1)">` +
      `<ellipse cx="7" cy="13" rx="3" ry="3.9"/>` +
      `<ellipse cx="13.6" cy="8.4" rx="3.2" ry="4.3"/>` +
      `<ellipse cx="20.6" cy="8.4" rx="3.2" ry="4.3"/>` +
      `<ellipse cx="27" cy="13" rx="3" ry="3.9"/>` +
      `<ellipse cx="17" cy="23" rx="7.6" ry="6.6"/>` +
      `</g>` +
      `<text x="86" y="48" font-family="${FONT}" font-size="54" font-weight="700" fill="${INK}">Barkday</text>` +
      `</g>`,
  )

  if (card.artInner) {
    parts.push(
      `<g transform="translate(140 250)">` +
        `<svg width="800" height="600" viewBox="0 0 400 300">${card.artInner}</svg>` +
        `</g>`,
    )
  } else {
    // The calculators have no illustration, so the space above the number
    // gets a watermark rather than being left blank.
    parts.push(
      `<g transform="translate(${cx - 170} 330) scale(10.6)" fill="${accent}" opacity="0.5">` +
        `<ellipse cx="7" cy="13" rx="3" ry="3.9"/>` +
        `<ellipse cx="13.6" cy="8.4" rx="3.2" ry="4.3"/>` +
        `<ellipse cx="20.6" cy="8.4" rx="3.2" ry="4.3"/>` +
        `<ellipse cx="27" cy="13" rx="3" ry="3.9"/>` +
        `<ellipse cx="17" cy="23" rx="7.6" ry="6.6"/>` +
        `</g>`,
    )
  }

  // The words sit in whatever space the art and the tiles leave, centred in
  // it, so a card with a picture and a card without are both balanced.
  const regionTop = hasArt ? 900 : 700
  const regionBottom = facts.length > 0 ? SHARE_HEIGHT - 470 : SHARE_HEIGHT - 260

  const eyebrowH = 64
  const headH = headLines.length * (hSize + 12)
  const noteH = card.headlineNote ? 80 : 0
  const subH = subLines.length > 0 ? subLines.length * 56 + 16 : 0
  const blockH = eyebrowH + headH + noteH + subH

  let y = regionTop + Math.max(0, (regionBottom - regionTop - blockH) / 2)

  parts.push(
    `<text x="${cx}" y="${y + 42}" text-anchor="middle" font-family="${FONT}" font-size="42" fill="${MUTED}">${escapeXml(card.eyebrow)}</text>`,
  )
  y += eyebrowH

  parts.push(
    `<text text-anchor="middle" font-family="${FONT}" font-size="${hSize}" font-weight="800" fill="${INK}">${tspans(headLines, cx, y + hSize * 0.82, hSize + 12)}</text>`,
  )
  y += headH

  if (card.headlineNote) {
    parts.push(
      `<text x="${cx}" y="${y + 52}" text-anchor="middle" font-family="${FONT}" font-size="48" fill="${MUTED}">${escapeXml(card.headlineNote)}</text>`,
    )
    y += noteH
  }

  if (subLines.length > 0) {
    parts.push(
      `<text text-anchor="middle" font-family="${FONT}" font-size="40" fill="${INK}">${tspans(subLines, cx, y + 56, 56)}</text>`,
    )
    y += subH
  }

  if (facts.length > 0) {
    const tileY = SHARE_HEIGHT - 430
    const gap = 24
    const total = SHARE_WIDTH - 192
    const tileW = (total - gap * (facts.length - 1)) / facts.length
    facts.forEach((fact, i) => {
      const x = 96 + i * (tileW + gap)
      parts.push(
        `<rect x="${x}" y="${tileY}" width="${tileW}" height="180" rx="28" fill="${accent}" fill-opacity="0.55"/>`,
      )
      const label = wrapText(fact.label, Math.floor(tileW / 13), 2)
      parts.push(
        `<text text-anchor="middle" font-family="${FONT}" font-size="26" fill="${MUTED}">${tspans(label, x + tileW / 2, tileY + 46, 30)}</text>`,
      )
      // Breed names are long and tiles are not: size the value to fit rather
      // than letting "German Shepherd Dog" run off the edge.
      const valueSize = Math.max(
        22,
        Math.min(44, Math.floor((tileW * 0.88) / (0.56 * Math.max(1, fact.value.length)))),
      )
      parts.push(
        `<text x="${x + tileW / 2}" y="${tileY + 134}" text-anchor="middle" font-family="${FONT}" font-size="${valueSize}" font-weight="700" fill="${INK}">${escapeXml(fact.value)}</text>`,
      )
    })
  }

  parts.push(
    `<text x="${cx}" y="${SHARE_HEIGHT - 150}" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="600" fill="${MUTED}">natejums.github.io/barkday</text>`,
  )

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${SHARE_WIDTH}" height="${SHARE_HEIGHT}" ` +
    `viewBox="0 0 ${SHARE_WIDTH} ${SHARE_HEIGHT}">${parts.join('')}</svg>`
  )
}
