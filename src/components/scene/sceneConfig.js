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
