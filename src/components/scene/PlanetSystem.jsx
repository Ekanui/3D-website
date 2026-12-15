import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function PlanetSystem({
  accentColor = '#38bdf8',
  orbitSpeed = 0.15,
  ringTilt = 0.35,
}) {
  const systemRef = useRef()
  const coreRef = useRef()
  const ringRef = useRef()
  const moonARef = useRef()
  const moonBRef = useRef()

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    if (systemRef.current) {
      systemRef.current.rotation.y += delta * orbitSpeed
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = THREE.MathUtils.lerp(
        ringRef.current.rotation.x,
        Math.PI / 2 + ringTilt,
        0.04
      )
      ringRef.current.rotation.z += delta * 0.12
    }
    if (moonARef.current) {
      moonARef.current.position.x = Math.cos(t * 0.65) * 3.1
      moonARef.current.position.z = Math.sin(t * 0.65) * 3.1
      moonARef.current.rotation.y += delta * 0.8
    }
    if (moonBRef.current) {
      moonBRef.current.position.x = Math.cos(t * 0.42 + Math.PI) * 4.1
      moonBRef.current.position.y = Math.sin(t * 0.42 + Math.PI) * 1.1
      moonBRef.current.position.z = Math.sin(t * 0.42 + Math.PI) * 4.1
      moonBRef.current.rotation.x += delta * 0.6
    }
  })

  return (
    <group ref={systemRef}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive={accentColor}
          emissiveIntensity={0.32}
          roughness={0.4}
          metalness={0.7}
          wireframe
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.18, 32, 32]} />
        <meshStandardMaterial
          color="#0b132b"
          emissive={accentColor}
          emissiveIntensity={0.14}
          roughness={0.65}
          metalness={0.35}
        />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2 + ringTilt, 0, 0]}>
        <torusGeometry args={[2.55, 0.035, 16, 100]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.65} />
      </mesh>

      <mesh ref={moonARef} position={[3.1, 0, 0]}>
        <octahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial
          color="#f8fafc"
          emissive={accentColor}
          emissiveIntensity={0.55}
          wireframe
        />
      </mesh>

      <mesh ref={moonBRef} position={[-4.1, 0, 0]}>
        <icosahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={0.35}
          wireframe
        />
      </mesh>
    </group>
  )
}
