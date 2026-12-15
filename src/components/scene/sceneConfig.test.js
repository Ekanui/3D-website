import { describe, it, expect } from 'vitest'
import { DEFAULT_CAMERA_STATE, getTargetCameraState } from './sceneConfig'
import { PROJECTS } from '../../data/projects'

describe('getTargetCameraState', () => {
  it('returns default deep-space camera state when no project is selected', () => {
    expect(getTargetCameraState(null)).toEqual(DEFAULT_CAMERA_STATE)
  })

  it('returns project camera position and accent color when a project is active', () => {
    const project = PROJECTS[0]
    const state = getTargetCameraState(project)
    expect(state.position).toEqual(project.scenePreset.cameraPosition)
    expect(state.accentColor).toBe(project.accentColor)
    expect(state.orbitSpeed).toBe(project.scenePreset.orbitSpeed)
  })
})
