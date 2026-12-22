import { describe, it, expect } from 'vitest'
import * as THREE from 'three'
import { createAtmosphereUniforms } from './sceneConfig'

describe('createAtmosphereUniforms', () => {
  it('builds Three.js shader uniforms with the given accent color', () => {
    const uniforms = createAtmosphereUniforms('#38bdf8', 0.85, 3.0)
    expect(uniforms.uColor.value).toBeInstanceOf(THREE.Color)
    expect(uniforms.uColor.value.getHexString()).toBe('38bdf8')
    expect(uniforms.uIntensity.value).toBe(0.85)
    expect(uniforms.uPower.value).toBe(3.0)
  })
})
