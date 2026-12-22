import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { AtmosphereShell } from './AtmosphereShell'
export function PlanetSystem({ accentColor = '#38bdf8' }) {
  const systemRef = useRef()
  const coreRef = useRef()

  useFrame((state, delta) => {
    if (systemRef.current) {
      systemRef.current.rotation.y += delta * 0.08
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25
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

      <AtmosphereShell accentColor={accentColor} radius={1.28} />
    </group>
  )
}
