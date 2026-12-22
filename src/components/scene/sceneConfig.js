import * as THREE from 'three'

export const FOV = 50
export const BASE_DISTANCE = 10
export const SCENE_HALF_WIDTH = 5.5
export const MAX_DISTANCE = 40
export const FOCUS_PULL = 0.45
export const FOCUS_ZOOM = 1.5
export const DEFAULT_ACCENT = '#38bdf8'

export function getFitDistance(aspect) {
  if (!Number.isFinite(aspect) || aspect <= 0) return BASE_DISTANCE

  const tan = Math.tan((FOV * Math.PI) / 360)
  return Math.min(
    MAX_DISTANCE,
    Math.max(BASE_DISTANCE, SCENE_HALF_WIDTH / (tan * aspect))
  )
}

export function getCameraTarget(subject, aspect) {
  const fit = getFitDistance(aspect)
  if (!subject) {
    return { position: [0, 0, fit], accentColor: DEFAULT_ACCENT }
  }

  return {
    position: [
      subject.position[0] * FOCUS_PULL,
      subject.position[1] * FOCUS_PULL,
      fit - FOCUS_ZOOM,
    ],
    accentColor: subject.accentColor,
  }
}

export function dampFactor(speed, delta) {
  const clamped = Math.min(Math.max(delta, 0), 0.1)
  return 1 - Math.exp(-speed * clamped)
}

export function createAtmosphereUniforms(
  accentColor = DEFAULT_ACCENT,
  intensity = 0.85,
  power = 3.0
) {
  return {
    uColor: { value: new THREE.Color(accentColor) },
    uIntensity: { value: intensity },
    uPower: { value: power },
  }
}

export function buildOrbitRingPoints(radius, segments = 72, yOffset = 0) {
  const points = []
  for (let i = 0; i <= segments; i += 1) {
    const theta = (i / segments) * Math.PI * 2
    points.push([
      Math.cos(theta) * radius,
      yOffset,
      Math.sin(theta) * radius,
    ])
  }
  return points
}

export function getUniqueOrbitRadii(planets) {
  const seen = new Set()
  const radii = []
  for (const planet of planets) {
    const [x, y, z] = planet.position
    const r = Number(Math.hypot(x, y, z).toFixed(2))
    if (r > 0 && !seen.has(r)) {
      seen.add(r)
      radii.push(r)
    }
  }
  return radii
}
