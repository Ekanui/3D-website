import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { SectionPanel } from './SectionPanel'

afterEach(() => {
  cleanup()
})

describe('SectionPanel', () => {
  it('renders Pilot panel for about section', () => {
    render(<SectionPanel activeSection="about" />)
    expect(screen.getByText(/\/\/ Pilot/i)).toBeTruthy()
    expect(screen.getByText(/Systems, Embedded & Interactive Web/i)).toBeTruthy()
  })

  it('renders Comms panel for contact section', () => {
    render(<SectionPanel activeSection="contact" />)
    expect(screen.getByText(/\/\/ Comms/i)).toBeTruthy()
    expect(screen.getByText(/Open Communication Channels/i)).toBeTruthy()
    expect(screen.getByRole('link', { name: /Send Email/i })).toBeTruthy()
    expect(screen.getByRole('link', { name: /GitHub/i })).toBeTruthy()
  })

  it('renders nothing for projects or unknown section', () => {
    const { container } = render(<SectionPanel activeSection="projects" />)
    expect(container.firstChild).toBeNull()
  })
})
