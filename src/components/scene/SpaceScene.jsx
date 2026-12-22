import { Component, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { BASE_DISTANCE, FOV, getCameraTarget } from './sceneConfig'
import { getSubjectById } from '../../data/subjects'
import { StarfieldBackground } from './StarfieldBackground'
import { PlanetSystem } from './PlanetSystem'
import { OrbitalPaths } from './OrbitalPaths'
import { SubjectPlanets } from './SubjectPlanets'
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

export function SpaceScene({ activeSubjectId = null, onSelectSubject = () => {} }) {
  const subject = getSubjectById(activeSubjectId) ?? null
  const { accentColor } = getCameraTarget(subject)

  return (
    <WebGLErrorBoundary>
      <Canvas
        camera={{ position: [0, 0, BASE_DISTANCE], fov: FOV }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <StarfieldBackground accentColor={accentColor} />
          <CameraRig subject={subject}>
            <PlanetSystem accentColor={accentColor} />
            <OrbitalPaths
              accentColor={accentColor}
              activeSubjectId={activeSubjectId}
            />
            <SubjectPlanets
              activeSubjectId={activeSubjectId}
              onSelect={onSelectSubject}
            />
          </CameraRig>
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  )
}
