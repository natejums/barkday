import { describe, expect, it } from 'vitest'
import { buildShareSvg, escapeXml, SHARE_HEIGHT, SHARE_WIDTH, wrapText } from './shareCard'

describe('wrapText', () => {
  it('breaks on words, not mid-word', () => {
    expect(wrapText('the quick brown fox', 10, 4)).toEqual(['the quick', 'brown fox'])
  })

  it('keeps a word longer than the budget rather than losing it', () => {
    expect(wrapText('supercalifragilistic', 5, 2)).toEqual(['supercalifragilistic'])
  })

  it('ellipsises when the text outruns the line budget', () => {
    const lines = wrapText('one two three four five six seven eight nine ten', 9, 2)
    expect(lines).toHaveLength(2)
    expect(lines[1]!.endsWith('…')).toBe(true)
  })

  it('handles empty input', () => {
    expect(wrapText('', 10, 2)).toEqual([])
  })
})

describe('escapeXml', () => {
  it('escapes everything that would break the document', () => {
    expect(escapeXml(`<a & "b" 'c'>`)).toBe('&lt;a &amp; &quot;b&quot; &apos;c&apos;&gt;')
  })
})

describe('buildShareSvg', () => {
  const base = { eyebrow: 'Rufus is about', headline: '28', headlineNote: 'human years old' }

  it('is a 9:16 document, the frame every story and reel wants', () => {
    const svg = buildShareSvg(base)
    expect(svg.startsWith('<svg')).toBe(true)
    expect(svg).toContain(`width="${SHARE_WIDTH}"`)
    expect(svg).toContain(`height="${SHARE_HEIGHT}"`)
    expect(SHARE_HEIGHT / SHARE_WIDTH).toBeCloseTo(16 / 9, 5)
  })

  it('carries the words it was given, and the site to come back to', () => {
    const svg = buildShareSvg({ ...base, subline: 'Mature adult.' })
    expect(svg).toContain('Rufus is about')
    expect(svg).toContain('human years old')
    expect(svg).toContain('Mature adult.')
    expect(svg).toContain('natejums.github.io/barkday')
  })

  it('escapes text rather than letting it break the document', () => {
    const svg = buildShareSvg({ ...base, eyebrow: 'Rufus & "Bear" <3' })
    expect(svg).toContain('Rufus &amp; &quot;Bear&quot; &lt;3')
    expect(svg).not.toContain('"Bear"')
  })

  it('embeds the illustration when a page has one', () => {
    const svg = buildShareSvg({ ...base, artInner: '<circle cx="1" cy="2" r="3"/>' })
    expect(svg).toContain('<circle cx="1" cy="2" r="3"/>')
    expect(svg).toContain('viewBox="0 0 400 300"')
  })

  it('shrinks the headline instead of letting a long job title overrun', () => {
    const short = buildShareSvg({ ...base, headline: '28' })
    const long = buildShareSvg({ ...base, headline: 'Demolition Contractor' })
    const size = (svg: string) => Number(/font-size="(\d+)" font-weight="800"/.exec(svg)![1])
    expect(size(long)).toBeLessThan(size(short))
  })

  it('renders at most three fact tiles', () => {
    const svg = buildShareSvg({
      ...base,
      facts: [
        { label: 'One', value: '1' },
        { label: 'Two', value: '2' },
        { label: 'Three', value: '3' },
        { label: 'Four', value: '4' },
      ],
    })
    expect(svg).toContain('One')
    expect(svg).not.toContain('Four')
  })

  it('has no external references, so the canvas it is drawn on stays untainted', () => {
    const svg = buildShareSvg({ ...base, subline: 'Anything.' })
    expect(svg).not.toMatch(/https?:\/\/(?!www\.w3\.org)/)
    expect(svg).not.toContain('<image')
    expect(svg).not.toContain('@import')
  })
})
