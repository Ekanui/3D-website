import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, within } from '@testing-library/react'

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }) => <div data-testid="r3f-canvas">{children}</div>,
  useFrame: vi.fn(),
}))

vi.mock('@react-three/drei', () => ({
  Text: () => null,
  useGLTF: () => ({ scene: {} }),
  Stars: () => null,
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

  it('switches between Missions, Telemetry (About), and Comms (Contact) tabs', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Telemetry/i }))
    expect(screen.getByText(/Systems, Embedded & Interactive Web/i)).toBeTruthy()
    expect(screen.getByText(/Orbital Engineering Profile/i)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: /Comms/i }))
    expect(screen.getByText(/Direct Uplink/i)).toBeTruthy()
  })

  it('toggles audio mute button state', () => {
    render(<App />)
    const muteBtn = screen.getByRole('button', { name: /audio/i })
    expect(muteBtn.getAttribute('aria-pressed')).toBe('false')
    fireEvent.click(muteBtn)
    expect(muteBtn.getAttribute('aria-pressed')).toBe('true')
  })
})
