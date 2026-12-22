import { useEffect, useRef, useState } from 'react'
import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SUBJECT_PLANETS } from '../../data/subjects'

function SubjectPlanet({ planet, active, onSelect }) {
  const [hovered, setHovered] = useState(false)
  const [group, setGroup] = useState(null)
  const meshRef = useRef()

  useEffect(() => {
    if (hovered) document.body.style.cursor = 'pointer'
    return () => {
      if (hovered) document.body.style.cursor = 'default'
    }
  }, [hovered])

  useEffect(() => () => {
    document.body.style.cursor = 'default'
  }, [])

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (active ? 0.8 : 0.3)
    }
    if (!group) return
    const target = hovered || active ? 1.25 : 1
    const scale = THREE.MathUtils.lerp(group.scale.x, target, 0.12)
    group.scale.setScalar(scale)
  })

  const geometry = () => {
    if (planet.shape === 'torusKnot') {
      return <torusKnotGeometry args={[planet.radius * 0.7, planet.radius * 0.25, 64, 8]} />
    }
    if (planet.shape === 'sphere') {
      return <icosahedronGeometry args={[planet.radius, 1]} />
    }
    if (planet.shape === 'tetrahedron') {
      return <tetrahedronGeometry args={[planet.radius, 0]} />
    }
    if (planet.shape === 'dodecahedron') {
      return <dodecahedronGeometry args={[planet.radius, 0]} />
    }
    return <octahedronGeometry args={[planet.radius, 0]} />
  }

  const highlighted = hovered || active

  return (
    <group
      ref={setGroup}
      position={planet.position}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(planet.id)
      }}
      onPointerEnter={(event) => {
        event.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh ref={meshRef}>
        {geometry()}
        <meshStandardMaterial
          color="#f8fafc"
          emissive={planet.accentColor}
          emissiveIntensity={active ? 0.95 : hovered ? 0.7 : 0.45}
          wireframe
        />
      </mesh>

      {highlighted ? (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[planet.radius * 1.35, planet.radius * 1.48, 32]} />
          <meshBasicMaterial
            color={planet.accentColor}
            transparent
            opacity={active ? 0.85 : 0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
      ) : null}

      <Html center position={[0, -(planet.radius + 0.36), 0]} zIndexRange={[3, 0]}>
        <div
          data-testid={`planet-badge-${planet.id}`}
          data-active={active ? 'true' : 'false'}
          style={{
            color: highlighted ? planet.accentColor : '#cbd5e1',
            borderColor: highlighted ? planet.accentColor : 'rgba(148, 163, 184, 0.25)',
            boxShadow: active ? `0 0 12px ${planet.accentColor}40` : 'none',
            backgroundColor: 'rgba(2, 6, 23, 0.72)',
            backdropFilter: 'blur(6px)',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderRadius: '4px',
            padding: '2px 6px',
            fontFamily: 'monospace',
            fontSize: '10px',
            letterSpacing: '0.08em',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            textTransform: 'uppercase',
          }}
        >
          {planet.label}
        </div>
      </Html>
    </group>
  )
}

export function SubjectPlanets({ activeSubjectId = null, onSelect = () => {} }) {
  return (
    <>
      {SUBJECT_PLANETS.map((planet) => (
        <SubjectPlanet
          key={planet.id}
          planet={planet}
          active={activeSubjectId === planet.id}
          onSelect={onSelect}
        />
      ))}
    </>
  )
}
