import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { createAtmosphereUniforms } from './sceneConfig'

const VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uPower;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float rim = 1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0);
    float glow = pow(rim, uPower) * uIntensity;
    gl_FragColor = vec4(uColor * glow, glow);
  }
`

export function AtmosphereShell({
  accentColor = '#38bdf8',
  radius = 1.28,
  intensity = 0.85,
  power = 3.0,
}) {
  const materialRef = useRef()
  const initialUniforms = useMemo(
    () => createAtmosphereUniforms(accentColor, intensity, power),
    [accentColor, intensity, power]
  )

  useEffect(() => {
    const mat = materialRef.current
    if (!mat?.uniforms) return
    mat.uniforms.uColor.value.set(accentColor)
    mat.uniforms.uIntensity.value = intensity
    mat.uniforms.uPower.value = power
  }, [accentColor, intensity, power])

  return (
    <mesh scale={1.16}>
      <sphereGeometry args={[radius, 32, 32]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={initialUniforms}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
      />
    </mesh>
  )
}
