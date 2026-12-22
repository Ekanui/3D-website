import { describe, it, expect } from 'vitest'
import {
  BASE_DISTANCE,
  DEFAULT_ACCENT,
  FOV,
  MAX_DISTANCE,
  FOCUS_PULL,
  FOCUS_ZOOM,
  getFitDistance,
  getCameraTarget,
  dampFactor,
} from './sceneConfig'
import { SUBJECT_PLANETS } from '../../data/subjects'

describe('getFitDistance', () => {
  it('keeps the base distance on wide screens', () => {
    expect(getFitDistance(16 / 9)).toBe(BASE_DISTANCE)
  })

  it('keeps every planet inside the view from portrait to widescreen', () => {
    const tan = Math.tan((FOV * Math.PI) / 360)
    for (const aspect of [0.46, 0.75, 1, 16 / 9]) {
      const halfWidth = getFitDistance(aspect) * tan * aspect
      for (const p of SUBJECT_PLANETS) {
        expect(Math.abs(p.position[0]) + p.radius).toBeLessThanOrEqual(halfWidth + 1e-6)
      }
    }
  })

  it('falls back to the base distance for unusable aspect ratios', () => {
    for (const a of [0, -1, NaN, Infinity, undefined]) expect(getFitDistance(a)).toBe(BASE_DISTANCE)
  })

  it('never exceeds MAX_DISTANCE', () => {
    expect(getFitDistance(0.05)).toBeLessThanOrEqual(MAX_DISTANCE)
  })
})

describe('getCameraTarget', () => {
  it('looks at the whole system by default', () => {
    expect(getCameraTarget(null)).toEqual({ position: [0, 0, BASE_DISTANCE], accentColor: DEFAULT_ACCENT })
  })

  it('eases toward the active planet and adopts its accent colour', () => {
    const p = SUBJECT_PLANETS[0]
    const t = getCameraTarget(p)
    expect(t.position[0]).toBeCloseTo(p.position[0] * FOCUS_PULL)
    expect(t.position[1]).toBeCloseTo(p.position[1] * FOCUS_PULL)
    expect(t.position[2]).toBeCloseTo(BASE_DISTANCE - FOCUS_ZOOM)
    expect(t.accentColor).toBe(p.accentColor)
  })
})

describe('dampFactor', () => {
  it('computes clamped frame-rate-independent damping factor in (0, 1)', () => {
    const f1 = dampFactor(3, 0.016)
    const f2 = dampFactor(3, 10)
    expect(f1).toBeGreaterThan(0)
    expect(f1).toBeLessThan(1)
    expect(f2).toBeLessThan(1)
  })
})
