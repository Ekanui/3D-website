import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getCameraTarget, dampFactor } from './sceneConfig'

export function CameraRig({ subject = null, children }) {
  const targetVec = useRef(new THREE.Vector3(0, 0, 10))

  useFrame((state, delta) => {
    const aspect = state.size.width / state.size.height
    const target = getCameraTarget(subject, aspect)
    const posAlpha = dampFactor(3.2, delta)
    const rotAlpha = dampFactor(4.0, delta)

    targetVec.current.set(...target.position)
    state.camera.position.lerp(targetVec.current, posAlpha)

    const { x, y } = state.pointer
    state.camera.rotation.x = THREE.MathUtils.lerp(
      state.camera.rotation.x,
      y * 0.08,
      rotAlpha
    )
    state.camera.rotation.y = THREE.MathUtils.lerp(
      state.camera.rotation.y,
      -x * 0.08,
      rotAlpha
    )
  })

  return <>{children}</>
}
