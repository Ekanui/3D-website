import { describe, it, expect } from 'vitest'
import { buildOrbitRingPoints, getUniqueOrbitRadii } from './sceneConfig'
import { SUBJECT_PLANETS } from '../../data/subjects'

describe('OrbitalPaths helpers', () => {
  it('generates closed ring coordinates at the requested radius', () => {
    const pts = buildOrbitRingPoints(3, 16, 0.5)
    expect(pts).toHaveLength(17)
    expect(pts[0][0]).toBeCloseTo(3)
    expect(pts[0][1]).toBe(0.5)
    expect(pts[16][0]).toBeCloseTo(pts[0][0])
  })

  it('derives positive unique orbital radii from subject planets', () => {
    const radii = getUniqueOrbitRadii(SUBJECT_PLANETS)
    expect(radii.length).toBeGreaterThan(0)
    for (const r of radii) expect(r).toBeGreaterThan(0)
  })
})
