import { Component, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { getTargetCameraState } from './sceneConfig'
import { StarfieldBackground } from './StarfieldBackground'
import { PlanetSystem } from './PlanetSystem'
import { CameraRig } from './CameraRig'

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          data-testid="scene-fallback"
          className="w-full h-full bg-gradient-to-br from-slate-950 via-indigo-950/60 to-slate-950"
        />
      )
    }
    return this.props.children
  }
}

export function SpaceScene({ activeProject = null }) {
  const { position, accentColor, orbitSpeed, ringTilt } =
    getTargetCameraState(activeProject)

  return (
    <WebGLErrorBoundary>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <StarfieldBackground accentColor={accentColor} />
          <CameraRig targetPosition={position}>
            <PlanetSystem
              accentColor={accentColor}
              orbitSpeed={orbitSpeed}
              ringTilt={ringTilt}
            />
          </CameraRig>
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  )
}
