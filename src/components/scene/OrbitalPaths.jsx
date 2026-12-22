import { useMemo } from 'react'
import * as THREE from 'three'
import { SUBJECT_PLANETS } from '../../data/subjects'
import { buildOrbitRingPoints, getUniqueOrbitRadii } from './sceneConfig'

function OrbitRing({ radius, color, opacity = 0.16, rotation = [0, 0, 0] }) {
  const geometry = useMemo(() => {
    const pts = buildOrbitRingPoints(radius, 72, 0).map(
      ([x, y, z]) => new THREE.Vector3(x, y, z)
    )
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [radius])

  return (
    <lineLoop geometry={geometry} rotation={rotation}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineLoop>
  )
}

export function OrbitalPaths({ accentColor = '#38bdf8', activeSubjectId = null }) {
  const radii = useMemo(() => getUniqueOrbitRadii(SUBJECT_PLANETS), [])
  const activePlanet = useMemo(
    () => SUBJECT_PLANETS.find((p) => p.id === activeSubjectId) ?? null,
    [activeSubjectId]
  )

  return (
    <group>
      <OrbitRing radius={2.35} color={accentColor} opacity={0.28} rotation={[Math.PI / 5, 0, 0.25]} />
      {radii.map((radius, idx) => (
        <OrbitRing
          key={radius}
          radius={radius}
          color={accentColor}
          opacity={0.14}
          rotation={[Math.PI / 2.4 + idx * 0.12, idx * 0.18, 0]}
        />
      ))}
      {activePlanet ? (
        <group position={activePlanet.position}>
          <OrbitRing
            radius={activePlanet.radius * 1.65}
            color={activePlanet.accentColor}
            opacity={0.65}
            rotation={[Math.PI / 3, 0.2, 0]}
          />
        </group>
      ) : null}
    </group>
  )
}
