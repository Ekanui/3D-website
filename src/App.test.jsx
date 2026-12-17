import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react'
import { SECTIONS } from './data/projects'
vi.mock('./components/scene/SpaceScene', () => ({
  SpaceScene: ({ activeSubjectId, onSelectSubject }) => (
    <div data-testid="scene" data-active={activeSubjectId ?? ''}>
      {['iot-home-controller', 'about', 'contact'].map((id) => (
        <button key={id} type="button" data-testid={`planet-${id}`} onClick={() => onSelectSubject(id)} />
      ))}
    </div>
  ),
}))
import App from './App'
afterEach(() => {
  cleanup()
})

describe('Space 3D Portfolio App', () => {
  it('renders portfolio header and mission list', () => {
    render(<App />)
    expect(screen.getByText(/Nitisak HOUNGALOUNE/i)).toBeTruthy()
    expect(screen.getByText(/IoT Home Controller/i)).toBeTruthy()
    expect(screen.getByText(/Algorithm Visualizer/i)).toBeTruthy()
    expect(screen.getByText(/Sentiment Analysis/i)).toBeTruthy()
  })

  it('opens and closes project detail modal on click and Escape', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /IoT Home Controller/i }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeTruthy()
    expect(within(dialog).getByText(/ORBITAL-01/i)).toBeTruthy()
    expect(within(dialog).getByText(/Real-time bidirectional MQTT/i)).toBeTruthy()
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('renders one tab per section inside the Sections navigation', () => {
    render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Sections' })
    for (const s of SECTIONS) expect(within(nav).getByRole('button', { name: s.label })).toBeTruthy()
  })

  it('marks the active tab and echoes its label in the panel eyebrow', () => {
    render(<App />)
    for (const s of SECTIONS) {
      const tab = screen.getByRole('button', { name: s.label })
      fireEvent.click(tab)
      expect(tab.getAttribute('aria-current')).toBe('true')
      expect(screen.getByText(`// ${s.label}`)).toBeTruthy()
      for (const other of SECTIONS.filter((o) => o.id !== s.id)) {
        expect(screen.getByRole('button', { name: other.label }).hasAttribute('aria-current')).toBe(false)
      }
    }
  })

  it('shows the active section hint and never calls a section telemetry', () => {
    render(<App />)
    for (const s of SECTIONS) {
      fireEvent.click(screen.getByRole('button', { name: s.label }))
      expect(screen.getByText(s.hint)).toBeTruthy()
      expect(document.body.textContent).not.toMatch(/telemetry/i)
    }
  })

  it('shows each panel body', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Pilot' }))
    expect(screen.getByText(/Systems, Embedded & Interactive Web/i)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Comms' }))
    expect(screen.getByText(/Open Communication Channels/i)).toBeTruthy()
  })

  it('uses readable footer text colours', () => {
    render(<App />)
    expect(screen.getByText(/system status/i).className).toContain('text-slate-400')
    expect(screen.getByText(SECTIONS[0].hint).className).toContain('text-slate-400')
  })

  it('has no audio controls', () => {
    render(<App />)
    expect(screen.queryByRole('button', { name: /audio|mute/i })).toBeNull()
  })

  it('has no active subject by default and clears it when the dialog closes', () => {
    render(<App />)
    expect(screen.getByTestId('scene').dataset.active).toBe('')
    fireEvent.click(screen.getByTestId('planet-iot-home-controller'))
    expect(screen.getByTestId('scene').dataset.active).toBe('iot-home-controller')
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.getByTestId('scene').dataset.active).toBe('')
  })

  it('opens the project dialog when a project planet is selected', () => {
    render(<App />)
    fireEvent.click(screen.getByTestId('planet-iot-home-controller'))
    expect(within(screen.getByRole('dialog')).getByText(/ORBITAL-01/i)).toBeTruthy()
  })

  it('switches to the Pilot or Comms panel when those planets are selected, closing any dialog', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /IoT Home Controller/i }))
    expect(screen.getByRole('dialog')).toBeTruthy()
    fireEvent.click(screen.getByTestId('planet-about'))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByText('// Pilot')).toBeTruthy()
    expect(screen.getByTestId('scene').dataset.active).toBe('about')
    fireEvent.click(screen.getByTestId('planet-contact'))
    expect(screen.getByText('// Comms')).toBeTruthy()
  })
})
