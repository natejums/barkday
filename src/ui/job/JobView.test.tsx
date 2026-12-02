import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeAll, describe, expect, it } from 'vitest'
import { JOBS } from '../../core'
import { JOB_ART } from './jobArt'
import { JobView } from './JobView'

/**
 * Reduced motion is reported as on, so the joke loading bar is skipped and the
 * reveal lands synchronously — which is also the behaviour we want tested.
 */
beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  })
})

function bubble(name: RegExp) {
  return screen.getAllByRole('button', { name }).find((b) => b.classList.contains('bubble'))!
}

describe('job art', () => {
  it('gives every job a picture', () => {
    for (const job of JOBS) {
      expect(JOB_ART[job.id], job.id).toBeDefined()
      expect(JOB_ART[job.id]!.backdrop, job.id).toMatch(/^#[0-9A-Fa-f]{6}$/)
    }
  })
})

describe('JobView', () => {
  it('asks the question in the open', () => {
    render(<JobView />)
    expect(
      screen.getByRole('heading', { name: /what job would your dog have in the human world/i }),
    ).toBeInTheDocument()
  })

  it('will not run until at least one trait is given', () => {
    render(<JobView />)
    expect(screen.getByRole('button', { name: /^go$/i })).toBeDisabled()

    fireEvent.click(bubble(/^Stubborn/i))
    expect(screen.getByRole('button', { name: /^go$/i })).toBeEnabled()
  })

  it('takes traits by tapping a bubble', () => {
    render(<JobView />)
    fireEvent.click(bubble(/^Clownish/i))
    expect(screen.getByRole('button', { name: /remove clownish/i })).toBeInTheDocument()
  })

  it('takes traits by typing, matching the nearest one it knows', () => {
    render(<JobView />)
    const input = screen.getByRole('combobox', { name: /add a trait/i })
    fireEvent.change(input, { target: { value: 'hyper' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    // "hyper" is not a trait name; it resolves to Tireless.
    expect(screen.getByRole('button', { name: /remove tireless/i })).toBeInTheDocument()
  })

  it('keeps words it cannot match as a custom trait', () => {
    render(<JobView />)
    const input = screen.getByRole('combobox', { name: /add a trait/i })
    fireEvent.change(input, { target: { value: 'loves cheese' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(screen.getByRole('button', { name: /remove loves cheese/i })).toBeInTheDocument()
  })

  it('marks the traits a chosen breed is known for', () => {
    render(<JobView />)
    fireEvent.change(screen.getByRole('combobox', { name: /^breed$/i }), {
      target: { value: 'Border Collie' },
    })
    const focused = bubble(/^Focused/i)
    expect(focused).toHaveAttribute('data-typical', 'true')
    expect(within(focused).getByText(/typical for a Border Collie/i)).toBeInTheDocument()
  })

  it('reveals a job, with a picture and an explanation', async () => {
    render(<JobView />)
    fireEvent.change(screen.getByLabelText(/their name/i), { target: { value: 'Jesse' } })
    fireEvent.change(screen.getByRole('combobox', { name: /^breed$/i }), {
      target: { value: 'Border Collie' },
    })
    for (const trait of [/^Focused/i, /^Bossy/i, /^Tireless/i]) fireEvent.click(bubble(trait))
    fireEvent.click(screen.getByRole('button', { name: /^go$/i }))

    expect(await screen.findByRole('heading', { name: /operations manager/i })).toBeInTheDocument()
    // The picture is a real labelled image, not decoration.
    expect(
      screen.getByRole('img', { name: /border collie working as an? operations manager/i }),
    ).toBeInTheDocument()
    // And the explanation cites the dog and the traits.
    const reveal = screen.getByRole('region', { name: /operations manager/i })
    expect(reveal).toHaveTextContent(/Jesse/)
    expect(reveal).toHaveTextContent(/focused/i)
    expect(reveal).toHaveTextContent(/also shortlisted/i)
  })
})
