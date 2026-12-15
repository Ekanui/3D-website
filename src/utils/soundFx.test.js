import { describe, it, expect, vi, afterEach } from 'vitest'
import { playHoverTone, playSelectTone, playCloseTone } from './soundFx'

describe('soundFx', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('does not throw when AudioContext is unavailable', () => {
    vi.stubGlobal('AudioContext', undefined)
    expect(() => playHoverTone(false)).not.toThrow()
    expect(() => playSelectTone(false)).not.toThrow()
    expect(() => playCloseTone(false)).not.toThrow()
  })

  it('does not invoke AudioContext when muted is true', () => {
    const ctor = vi.fn()
    vi.stubGlobal('AudioContext', ctor)
    playHoverTone(true)
    playSelectTone(true)
    expect(ctor).not.toHaveBeenCalled()
  })
})
