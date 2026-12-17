import { useEffect, useState } from 'react'
import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { SUBJECT_PLANETS } from '../../data/subjects'

function SubjectPlanet({ planet, active, onSelect }) {
  const [hovered, setHovered] = useState(false)
  const [group, setGroup] = useState(null)

  useEffect(() => {
    if (hovered) document.body.style.cursor = 'pointer'
    return () => {
      if (hovered) document.body.style.cursor = 'default'
    }
  }, [hovered])

  useEffect(() => () => {
    document.body.style.cursor = 'default'
  }, [])

  useFrame(() => {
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
      <mesh>
        {geometry()}
        <meshStandardMaterial
          color="#f8fafc"
          emissive={planet.accentColor}
          emissiveIntensity={active ? 0.9 : 0.45}
          wireframe
        />
      </mesh>
      <Html center position={[0, -(planet.radius + 0.32), 0]} zIndexRange={[3, 0]}>
        <div
          style={{
            color: active ? planet.accentColor : '#cbd5e1',
            fontFamily: 'monospace',
            fontSize: '10px',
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
