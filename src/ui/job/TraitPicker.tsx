import { useId, useMemo, useRef, useState } from 'react'
import { MAX_TRAITS, searchTraits, TRAIT_BY_ID, traitLabel } from '../../core'

interface Props {
  traits: readonly string[]
  customTraits: readonly string[]
  onChange: (traits: readonly string[], customTraits: readonly string[]) => void
  /** Every trait id, breed-typical ones first. */
  order: readonly string[]
  /** Trait ids the chosen breeds are known for, and which breed says so. */
  typical: ReadonlyMap<string, string>
}

/**
 * Both a text field and a bubble board.
 *
 * You can type a trait — "hyper", "couch potato", anything — and it resolves to
 * the nearest real trait, or is kept verbatim as a custom one. Or you can just
 * tap the bubbles, which reorder so the breed's typical traits come first.
 */
/**
 * How many bubbles show before "show all". The order puts breed-typical
 * traits first, so the visible set is already the relevant one.
 */
const VISIBLE_BUBBLES = 24

export function TraitPicker({ traits, customTraits, onChange, order, typical }: Props) {
  const [query, setQuery] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()
  const labelId = useId()

  const total = traits.length + customTraits.length
  const full = total >= MAX_TRAITS

  // Keep selected traits on screen even when they sort past the fold, so a
  // chip and its bubble never disagree.
  const shown = useMemo(() => {
    if (showAll) return order
    const head = order.slice(0, VISIBLE_BUBBLES)
    const picked = order.filter((id) => traits.includes(id) && !head.includes(id))
    return [...head, ...picked]
  }, [order, showAll, traits])
  const hidden = order.length - shown.length

  const suggestions = useMemo(
    () => searchTraits(query, 6).filter((t) => !traits.includes(t.id)),
    [query, traits],
  )

  function addTrait(id: string) {
    if (full || traits.includes(id)) return
    onChange([...traits, id], customTraits)
    setQuery('')
    setOpen(false)
    setActiveIndex(0)
  }

  function addCustom(text: string) {
    const clean = text.trim().replace(/\s+/g, ' ')
    if (!clean || full) return
    if (customTraits.some((c) => c.toLowerCase() === clean.toLowerCase())) return
    onChange(traits, [...customTraits, clean])
    setQuery('')
    setOpen(false)
  }

  function removeTrait(id: string) {
    onChange(traits.filter((t) => t !== id), customTraits)
  }

  function removeCustom(text: string) {
    onChange(traits, customTraits.filter((c) => c !== text))
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (suggestions.length === 0) return
      event.preventDefault()
      setOpen(true)
      const delta = event.key === 'ArrowDown' ? 1 : -1
      setActiveIndex((i) => (i + delta + suggestions.length) % suggestions.length)
      return
    }
    if (event.key === 'Enter') {
      if (!query.trim()) return
      event.preventDefault()
      const pick = open ? suggestions[activeIndex] : suggestions[0]
      if (pick) addTrait(pick.id)
      else addCustom(query)
      return
    }
    if (event.key === 'Escape') {
      setOpen(false)
      return
    }
    if (event.key === 'Backspace' && query === '') {
      if (customTraits.length > 0) removeCustom(customTraits[customTraits.length - 1]!)
      else if (traits.length > 0) removeTrait(traits[traits.length - 1]!)
    }
  }

  return (
    <div className="field">
      <span className="field__label" id={labelId}>
        What are they like?{' '}
        <span className="field__help" style={{ display: 'inline' }}>
          ({total} of {MAX_TRAITS})
        </span>
      </span>
      <p className="field__help" style={{ marginTop: 0, marginBottom: 8 }}>
        Type a word and press enter, or tap the bubbles. Anything goes — we'll match it to the
        nearest trait we know, and keep the rest as-is.
      </p>

      <div className="traitfield" onClick={() => inputRef.current?.focus()}>
        {traits.map((id) => (
          <span className="traitchip" key={id}>
            {traitLabel(id)}
            <button
              type="button"
              className="traitchip__x"
              aria-label={`Remove ${traitLabel(id)}`}
              onClick={(e) => {
                e.stopPropagation()
                removeTrait(id)
              }}
            >
              ×
            </button>
          </span>
        ))}
        {customTraits.map((text) => (
          <span className="traitchip traitchip--custom" key={text}>
            {text}
            <button
              type="button"
              className="traitchip__x"
              aria-label={`Remove ${text}`}
              onClick={(e) => {
                e.stopPropagation()
                removeCustom(text)
              }}
            >
              ×
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          className="traitfield__input"
          type="text"
          role="combobox"
          aria-label="Add a trait"
          aria-expanded={open && suggestions.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
          disabled={full}
          placeholder={full ? 'That is plenty to go on' : traits.length + customTraits.length ? 'Add another…' : 'stubborn, nosey, lazy…'}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
            setActiveIndex(0)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
      </div>

      {open && suggestions.length > 0 ? (
        <ul className="traitsuggest" id={listId} role="listbox" aria-label="Matching traits">
          {suggestions.map((trait, index) => (
            <li
              key={trait.id}
              role="option"
              aria-selected={index === activeIndex}
              className="traitsuggest__option"
              onPointerEnter={() => setActiveIndex(index)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => addTrait(trait.id)}
            >
              <span>{trait.label}</span>
              <span className="traitsuggest__blurb">{trait.blurb}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="bubbles" role="group" aria-labelledby={labelId}>
        {shown.map((id) => {
          const trait = TRAIT_BY_ID[id]
          if (!trait) return null
          const selected = traits.includes(id)
          const breed = typical.get(id)
          return (
            <button
              key={id}
              type="button"
              className="bubble"
              aria-pressed={selected}
              data-typical={breed ? 'true' : undefined}
              disabled={!selected && full}
              title={breed ? `${trait.blurb} — typical for a ${breed}` : trait.blurb}
              onClick={() => (selected ? removeTrait(id) : addTrait(id))}
            >
              {trait.label}
              {breed ? <span className="visually-hidden"> — typical for a {breed}</span> : null}
            </button>
          )
        })}
      </div>

      {hidden > 0 ? (
        <button type="button" className="link-button" onClick={() => setShowAll(true)}>
          Show {hidden} more {hidden === 1 ? 'trait' : 'traits'}
        </button>
      ) : null}
      {showAll && order.length > VISIBLE_BUBBLES ? (
        <button type="button" className="link-button" onClick={() => setShowAll(false)}>
          Show fewer
        </button>
      ) : null}
    </div>
  )
}
