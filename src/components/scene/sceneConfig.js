export const DEFAULT_CAMERA_STATE = {
  position: [0, 0, 10],
  accentColor: '#38bdf8',
  orbitSpeed: 0.15,
  ringTilt: 0.35,
}

export function getTargetCameraState(activeProject) {
  if (!activeProject) {
    return DEFAULT_CAMERA_STATE
  }

  return {
    position: activeProject.scenePreset.cameraPosition,
    accentColor: activeProject.accentColor,
    orbitSpeed: activeProject.scenePreset.orbitSpeed,
    ringTilt: activeProject.scenePreset.ringTilt,
  }
}
