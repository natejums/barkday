import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BREEDS, findBreed } from '../../core'
import { DogMascot, featuresFor } from './DogMascot'
import { JOB_ART } from './jobArt'

const HEX = /^#[0-9A-Fa-f]{6}$/

describe('mascot features', () => {
  it('has a usable default when no breed is chosen', () => {
    const f = featuresFor(undefined)
    expect(f.ear).toBe('floppy')
    expect(f.muzzle).toBe('medium')
    expect(f.coat).toMatch(HEX)
  })

  it('gives every breed in the catalogue a complete, drawable set of features', () => {
    for (const breed of BREEDS) {
      const f = featuresFor(breed)
      expect(['prick', 'floppy', 'rose', 'button']).toContain(f.ear)
      expect(['short', 'medium', 'long']).toContain(f.muzzle)
      expect(['plume', 'curl', 'straight', 'stub']).toContain(f.tail)
      expect(['saddle', 'solid', 'spots']).toContain(f.marking)
      expect(f.coat).toMatch(HEX)
      expect(f.dark).toMatch(HEX)
      expect(f.light).toMatch(HEX)
    }
  })

  it('draws the breeds people can picture the way they picture them', () => {
    expect(featuresFor(findBreed('German Shepherd Dog')).ear).toBe('prick')
    expect(featuresFor(findBreed('German Shepherd Dog')).marking).toBe('saddle')
    expect(featuresFor(findBreed('Beagle')).ear).toBe('floppy')
    expect(featuresFor(findBreed('Greyhound')).ear).toBe('rose')
    expect(featuresFor(findBreed('Greyhound')).tail).toBe('straight')
    expect(featuresFor(findBreed('Pembroke Welsh Corgi')).tail).toBe('stub')
    expect(featuresFor(findBreed('Siberian Husky')).tail).toBe('curl')
  })

  it('shortens the muzzle for flat-faced breeds and lengthens it for hounds', () => {
    expect(featuresFor(findBreed('Pug')).muzzle).toBe('short')
    expect(featuresFor(findBreed('Beagle')).muzzle).toBe('long')
    expect(featuresFor(findBreed('Labrador Retriever')).muzzle).toBe('medium')
  })

  it('is stable: the same breed always draws the same dog', () => {
    const a = featuresFor(findBreed('Löwchen'))
    const b = featuresFor(findBreed('Löwchen'))
    expect(a).toEqual(b)
  })
})

describe('mascot rendering', () => {
  it('names the picture after the dog and the job, for screen readers', () => {
    render(
      <DogMascot breed={findBreed('German Shepherd Dog')} jobId="head-of-security" jobTitle="Head of Security" />,
    )
    expect(
      screen.getByRole('img', { name: /German Shepherd Dog working as a Head of Security/i }),
    ).toBeInTheDocument()
  })

  it('renders for every job, with or without a breed', () => {
    for (const jobId of Object.keys(JOB_ART)) {
      const { unmount } = render(<DogMascot jobId={jobId} jobTitle={jobId} />)
      expect(screen.getByRole('img')).toBeInTheDocument()
      unmount()
    }
  })

  it('renders an unknown job rather than throwing', () => {
    render(<DogMascot jobId="not-a-job" jobTitle="Mystery" />)
    expect(screen.getByRole('img', { name: /Mystery/i })).toBeInTheDocument()
  })
})
