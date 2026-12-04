import { useCallback, useRef, useState } from 'react'
import { buildShareSvg, SHARE_HEIGHT, SHARE_WIDTH, type ShareCard } from './shareCard'

const SITE_URL = 'https://natejums.github.io/barkday/'

interface Props {
  /** What the picture says. */
  card: ShareCard
  /** The message that travels with it. */
  text: string
  /** Deep link for the tab being shared. Defaults to the site root. */
  url?: string
  /** Downloaded filename, when the browser has no share sheet. */
  filename?: string
  /**
   * The illustration to bake into the card, if the page has one. Read at
   * share time so it always matches what is on screen.
   */
  artRef?: React.RefObject<SVGSVGElement | null>
  label?: string
}

type State = 'idle' | 'working' | 'shared' | 'downloaded' | 'copied' | 'error'

/**
 * Rasterise the card. Canvas is the only way to hand a real PNG to the share
 * sheet, and a `charset=utf-8` data URL avoids `btoa` choking on the
 * apostrophes and dashes in the copy.
 */
async function toPngBlob(svg: string): Promise<Blob> {
  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  const image = new Image()
  image.decoding = 'sync'
  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve()
    image.onerror = () => reject(new Error('Could not draw the card'))
    image.src = url
  })

  const canvas = document.createElement('canvas')
  canvas.width = SHARE_WIDTH
  canvas.height = SHARE_HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')
  ctx.drawImage(image, 0, 0, SHARE_WIDTH, SHARE_HEIGHT)

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('Could not encode the card')
  return blob
}

const MESSAGES: Record<State, string> = {
  idle: '',
  working: 'Building your card…',
  shared: 'Shared.',
  downloaded: 'Image saved — post it anywhere.',
  copied: 'Link copied.',
  error: "Couldn't build the image. The link is in your clipboard instead.",
}

/**
 * One button, then the system share sheet.
 *
 * `navigator.share` with a file is what Instagram, TikTok, Facebook, WhatsApp
 * and the rest register for, so on a phone this opens the real sheet and the
 * chosen app receives a 9:16 PNG it can post as a story or a reel. Desktop
 * browsers mostly cannot share files, so there the card is downloaded and the
 * link copied, which gets to the same place with one extra step.
 */
export function ShareButton({ card, text, url = SITE_URL, filename = 'barkday.png', artRef, label = 'Share' }: Props) {
  const [state, setState] = useState<State>('idle')
  const busy = useRef(false)

  const share = useCallback(async () => {
    if (busy.current) return
    busy.current = true
    setState('working')

    try {
      const artInner = artRef?.current?.innerHTML
      const svg = buildShareSvg(artInner ? { ...card, artInner } : card)
      const blob = await toPngBlob(svg)
      const file = new File([blob], filename, { type: 'image/png' })

      const nav = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean
      }

      if (typeof nav.share === 'function' && nav.canShare?.({ files: [file] })) {
        await nav.share({ files: [file], text, title: 'Barkday' })
        setState('shared')
        return
      }

      // No file sharing: save the picture, and put the link where they can paste it.
      const objectUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = objectUrl
      link.download = filename
      link.click()
      URL.revokeObjectURL(objectUrl)
      try {
        await navigator.clipboard?.writeText(`${text} ${url}`)
      } catch {
        /* clipboard is a nicety, not the point */
      }
      setState('downloaded')
    } catch (error) {
      // AbortError means they opened the sheet and changed their mind.
      if (error instanceof DOMException && error.name === 'AbortError') {
        setState('idle')
        return
      }
      try {
        await navigator.clipboard?.writeText(`${text} ${url}`)
        setState('copied')
      } catch {
        setState('error')
      }
    } finally {
      busy.current = false
    }
  }, [artRef, card, filename, text, url])

  return (
    <div className="share">
      <button
        type="button"
        className="share__button no-print"
        onClick={() => void share()}
        disabled={state === 'working'}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
          <path d="M13 3.5 18 9h-3.2v6.2h-3.6V9H8l5-5.5Z" />
          <path d="M5 13.4h2.4v5.2h11.2v-5.2H21V21H5v-7.6Z" />
        </svg>
        {state === 'working' ? 'Preparing…' : label}
      </button>
      {/* aria-live alone, not role="status": pages here already have a status
          region for the headline, and a second one competes with it. */}
      <p className="share__status" aria-live="polite">
        {MESSAGES[state]}
      </p>
    </div>
  )
}
