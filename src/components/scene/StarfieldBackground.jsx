import { Stars } from '@react-three/drei'

export function StarfieldBackground({ accentColor = '#38bdf8' }) {
  return (
    <>
      <color attach="background" args={['#020617']} />
      <fog attach="fog" args={['#020617', 12, 42]} />
      <ambientLight intensity={0.25} />
      <pointLight position={[10, 8, 10]} intensity={1.4} color="#e0f2fe" />
      <pointLight position={[-8, -6, -4]} intensity={0.9} color={accentColor} />
      <Stars
        radius={70}
        depth={45}
        count={2800}
        factor={3.8}
        saturation={0.35}
        fade
        speed={0.7}
      />
    </>
  )
}
