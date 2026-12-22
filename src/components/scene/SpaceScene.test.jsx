import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'

let shouldThrow = false

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children, camera }) => {
    if (shouldThrow) throw new Error('WebGL context lost')
    return (
      <div data-testid="r3f-canvas" data-fov={camera?.fov}>
        {children}
      </div>
    )
  },
  useFrame: vi.fn(),
}))

vi.mock('@react-three/drei', () => ({
  Stars: () => null,
  Html: ({ children }) => <div>{children}</div>,
}))

import { SpaceScene } from './SpaceScene'

afterEach(() => {
  shouldThrow = false
  cleanup()
})

describe('SpaceScene', () => {
  it('renders the R3F Canvas with expected FOV', () => {
    render(<SpaceScene />)
    const canvas = screen.getByTestId('r3f-canvas')
    expect(canvas.getAttribute('data-fov')).toBe('50')
  })

  it('renders gradient fallback when WebGL throws', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    shouldThrow = true
    render(<SpaceScene />)
    const fallback = screen.getByTestId('scene-fallback')
    expect(fallback.className).toContain('bg-gradient-to-br')
    spy.mockRestore()
  })
})
