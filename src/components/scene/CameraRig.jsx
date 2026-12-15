import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function CameraRig({ targetPosition = [0, 0, 10], children }) {
  const targetVec = useRef(new THREE.Vector3(...targetPosition))

  useFrame((state) => {
    targetVec.current.set(targetPosition[0], targetPosition[1], targetPosition[2])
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
