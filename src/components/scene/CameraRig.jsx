import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getCameraTarget } from './sceneConfig'

export function CameraRig({ subject = null, children }) {
  const targetVec = useRef(new THREE.Vector3(0, 0, 10))

  useFrame((state) => {
    const aspect = state.size.width / state.size.height
    const target = getCameraTarget(subject, aspect)
    targetVec.current.set(...target.position)
    state.camera.position.lerp(targetVec.current, 0.04)

    const { x, y } = state.pointer
    state.camera.rotation.x = THREE.MathUtils.lerp(
      state.camera.rotation.x,
      y * 0.08,
      0.05
    )
    state.camera.rotation.y = THREE.MathUtils.lerp(
      state.camera.rotation.y,
      -x * 0.08,
      0.05
    )
  })

  return <>{children}</>
}
