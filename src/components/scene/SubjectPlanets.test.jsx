import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'

vi.mock('@react-three/fiber', () => ({
  useFrame: vi.fn(),
}))

vi.mock('@react-three/drei', () => ({
  Html: ({ children }) => <div>{children}</div>,
}))

import { SubjectPlanets } from './SubjectPlanets'
import { SUBJECT_PLANETS } from '../../data/subjects'

afterEach(() => {
  cleanup()
})

describe('SubjectPlanets', () => {
  it('renders cockpit badges for all subject planets and marks the active one', () => {
    const active = SUBJECT_PLANETS[0]
    render(<SubjectPlanets activeSubjectId={active.id} onSelect={vi.fn()} />)
    const badge = screen.getByTestId(`planet-badge-${active.id}`)
    expect(badge.dataset.active).toBe('true')
    expect(badge.textContent).toContain(active.label)
  })
})
