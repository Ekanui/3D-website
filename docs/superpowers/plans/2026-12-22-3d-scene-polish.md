# 3D Scene & Planet Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the 3D space scene with a Fresnel atmosphere rim shader, sci-fi orbital trajectory rings, animated subject planet reticles and cockpit labels, and frame-rate-independent camera damping.

**Architecture:** Pure geometry and shader-uniform helpers (`createAtmosphereUniforms`, `buildOrbitRingPoints`) live alongside their R3F components in `src/components/scene/` so math and shader configuration are unit-tested without WebGL. `SpaceScene.jsx` composes `AtmosphereShell` (inside `PlanetSystem`), `OrbitalPaths`, upgraded `SubjectPlanets`, and damped `CameraRig`.

**Tech Stack:** Vite 6, React 19, Three.js, `@react-three/fiber`, `@react-three/drei`, Vitest, React Testing Library, Oxlint.

**Spec:** Derived from user selection (`3D Scene & Planet Polish` + `Sleek Sci-Fi Cockpit` aesthetic) on `d:\3d-project`.

## Global Constraints

- Keep `npm run lint` (`oxlint src`) at 0 warnings and 0 errors, and keep all 36 existing tests passing.
- Do not break `WebGLErrorBoundary` or lazy-loading of `SpaceScene` in `src/App.jsx`.
- Keep all Three.js geometries and shader materials lightweight (no external textures or large assets) so bundle size stays minimal.

## Review Focus

- `THREE.ShaderMaterial` uniforms must be memoized (`useMemo`) and updated via `.value` rather than recreating the shader on every render or accent-color change.
- `OrbitalPaths` must derive radii from `SUBJECT_PLANETS` positions so rings stay aligned if planet coordinates change.
- `CameraRig` frame-rate-independent damping must clamp `delta` (e.g. `Math.min(delta, 0.1)`) so tab-switching doesn't cause a sudden camera jump.
- `SubjectPlanets` `<Html>` cockpit badges must keep `pointerEvents: 'none'` so labels never intercept pointer events meant for the 3D meshes.
- `SpaceScene.test.jsx` mocks `@react-three/drei`; any new `@react-three/drei` imports (e.g. `Line`) must be compatible or use native Three.js `lineLoop` / `ringGeometry` so existing mocks stay clean.

---

### Task 1: Fresnel Atmosphere Rim Shader (`AtmosphereShell`)

**Files:**
- Create: `src/components/scene/AtmosphereShell.jsx`
- Modify: `src/components/scene/PlanetSystem.jsx:16-41`
- Test: `src/components/scene/AtmosphereShell.test.js`

**Interfaces:**
- Produces:
  - `createAtmosphereUniforms(accentColor: string, intensity?: number, power?: number)`
  - `AtmosphereShell({ accentColor, radius?, intensity?, power? })`

- [ ] **Step 1: Write the failing test in `src/components/scene/AtmosphereShell.test.js`**

```js
import { describe, it, expect } from 'vitest'
import * as THREE from 'three'
import { createAtmosphereUniforms } from './AtmosphereShell'

describe('createAtmosphereUniforms', () => {
  it('builds Three.js shader uniforms with the given accent color', () => {
    const uniforms = createAtmosphereUniforms('#38bdf8', 0.85, 3.0)
    expect(uniforms.uColor.value).toBeInstanceOf(THREE.Color)
    expect(uniforms.uColor.value.getHexString()).toBe('38bdf8')
    expect(uniforms.uIntensity.value).toBe(0.85)
    expect(uniforms.uPower.value).toBe(3.0)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/scene/AtmosphereShell.test.js`
Expected: FAIL with module not found `./AtmosphereShell`.

- [ ] **Step 3: Implement `AtmosphereShell.jsx` and mount it in `PlanetSystem.jsx`**

- In `AtmosphereShell.jsx`: export `createAtmosphereUniforms(accentColor = '#38bdf8', intensity = 0.85, power = 3.0)` and `AtmosphereShell` rendering a `<mesh scale={1.16}>` with `<sphereGeometry args={[radius, 32, 32]} />` and `<shaderMaterial>` (`transparent`, `depthWrite={false}`, `blending={THREE.AdditiveBlending}`, `side={THREE.BackSide}`) using a Fresnel rim fragment shader; update `uniforms.uColor.value.set(accentColor)` in `useEffect`.
- In `PlanetSystem.jsx`: render `<AtmosphereShell accentColor={accentColor} radius={1.28} />` inside the `<group ref={systemRef}>`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/scene/AtmosphereShell.test.js src/components/scene/SpaceScene.test.jsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/scene/AtmosphereShell.jsx src/components/scene/AtmosphereShell.test.js src/components/scene/PlanetSystem.jsx
git commit -m "feat: add Fresnel atmosphere rim shader to central planet"
```

---

### Task 2: Sci-Fi Orbital Trajectory Rings (`OrbitalPaths`)

**Files:**
- Create: `src/components/scene/OrbitalPaths.jsx`
- Modify: `src/components/scene/SpaceScene.jsx:44-52`
- Test: `src/components/scene/OrbitalPaths.test.js`

**Interfaces:**
- Consumes: `SUBJECT_PLANETS` from `src/data/subjects.js`
- Produces:
  - `buildOrbitRingPoints(radius: number, segments?: number, yOffset?: number): [number, number, number][]`
  - `getUniqueOrbitRadii(planets): number[]`
  - `OrbitalPaths({ accentColor, activeSubjectId })`

- [ ] **Step 1: Write the failing test in `src/components/scene/OrbitalPaths.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { buildOrbitRingPoints, getUniqueOrbitRadii } from './OrbitalPaths'
import { SUBJECT_PLANETS } from '../../data/subjects'

describe('OrbitalPaths helpers', () => {
  it('generates closed ring coordinates at the requested radius', () => {
    const pts = buildOrbitRingPoints(3, 16, 0.5)
    expect(pts).toHaveLength(17)
    expect(pts[0][0]).toBeCloseTo(3)
    expect(pts[0][1]).toBe(0.5)
    expect(pts[16][0]).toBeCloseTo(pts[0][0])
  })

  it('derives positive unique orbital radii from subject planets', () => {
    const radii = getUniqueOrbitRadii(SUBJECT_PLANETS)
    expect(radii.length).toBeGreaterThan(0)
    for (const r of radii) expect(r).toBeGreaterThan(0)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/scene/OrbitalPaths.test.js`
Expected: FAIL with module not found `./OrbitalPaths`.

- [ ] **Step 3: Implement `OrbitalPaths.jsx` and mount inside `SpaceScene.jsx`**

- Use native Three.js `<lineLoop>` with `BufferGeometry.setFromPoints` (memoized) and `<lineBasicMaterial transparent opacity={0.18} color={accentColor} />` for subtle equatorial & inclined cockpit orbit guides around the planet system, plus a brighter ring around the active subject planet when `activeSubjectId` is set.
- Mount `<OrbitalPaths accentColor={accentColor} activeSubjectId={activeSubjectId} />` inside `<CameraRig>` in `SpaceScene.jsx`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/scene/OrbitalPaths.test.js src/components/scene/SpaceScene.test.jsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/scene/OrbitalPaths.jsx src/components/scene/OrbitalPaths.test.js src/components/scene/SpaceScene.jsx
git commit -m "feat: add sci-fi orbital trajectory rings to 3D scene"
```

---

### Task 3: Upgraded `SubjectPlanets` Reticles, Self-Rotation & Cockpit Labels

**Files:**
- Modify: `src/components/scene/SubjectPlanets.jsx:1-99`
- Test: `src/components/scene/SubjectPlanets.test.jsx`

**Interfaces:**
- Consumes: `SUBJECT_PLANETS` from `src/data/subjects.js`
- Produces: `SubjectPlanets` with self-rotating planet meshes, a cockpit targeting ring when `hovered || active`, and sleek sci-fi `<Html>` badge styling.

- [ ] **Step 1: Write the failing test in `src/components/scene/SubjectPlanets.test.jsx`**

```jsx
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'

vi.mock('@react-three/fiber', () => ({
  useFrame: vi.fn(),
}))

vi.mock('@react-three/drei', () => ({
  Html: ({ children }) => <div>{children}</div>,
}))

import { SubjectPlanets } from './SubjectPlanets'
import { SUBJECT_PLANETS } from '../../data/subjects'

afterEach(() => {
  cleanup()
})

describe('SubjectPlanets', () => {
  it('renders cockpit badges for all subject planets and marks the active one', () => {
    const active = SUBJECT_PLANETS[0]
    render(<SubjectPlanets activeSubjectId={active.id} onSelect={vi.fn()} />)
    const badge = screen.getByTestId(`planet-badge-${active.id}`)
    expect(badge.dataset.active).toBe('true')
    expect(badge.textContent).toContain(active.label)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/scene/SubjectPlanets.test.jsx`
Expected: FAIL (`Unable to find an element by: [data-testid="planet-badge-..."]`).

- [ ] **Step 3: Upgrade `SubjectPlanets.jsx`**

- Add `meshRef` inside `SubjectPlanet` for gentle continuous rotation (`meshRef.current.rotation.y += delta * (active ? 0.8 : 0.3)`).
- Render a thin cockpit targeting ring (`<ringGeometry args={[planet.radius * 1.35, planet.radius * 1.48, 32]} />`) when `hovered || active`.
- Update the `<Html>` label to a crisp sci-fi cockpit badge (`data-testid={`planet-badge-${planet.id}`}`, `data-active={active ? 'true' : 'false'}`) with subtle border/glow matching `planet.accentColor`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/scene/SubjectPlanets.test.jsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/scene/SubjectPlanets.jsx src/components/scene/SubjectPlanets.test.jsx
git commit -m "feat: add targeting reticles and cockpit badges to SubjectPlanets"
```

---

### Task 4: Frame-Rate-Independent `CameraRig` Damping & Final Verification

**Files:**
- Modify: `src/components/scene/CameraRig.jsx:1-29`
- Modify: `src/components/scene/sceneConfig.js` (add `dampFactor(speed, delta)`)
- Modify: `src/components/scene/sceneConfig.test.js`

**Interfaces:**
- Produces: `dampFactor(speed: number, delta: number): number` in `sceneConfig.js` used by `CameraRig.jsx`.

- [ ] **Step 1: Write failing test for `dampFactor` in `src/components/scene/sceneConfig.test.js`**

```js
it('computes clamped frame-rate-independent damping factor in (0, 1)', () => {
  const f1 = dampFactor(3, 0.016)
  const f2 = dampFactor(3, 10)
  expect(f1).toBeGreaterThan(0)
  expect(f1).toBeLessThan(1)
  expect(f2).toBeLessThan(1)
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/scene/sceneConfig.test.js`
Expected: FAIL (`dampFactor is not a function`).

- [ ] **Step 3: Implement `dampFactor` in `sceneConfig.js` and use it in `CameraRig.jsx`**

- `dampFactor(speed, delta)`: `const clamped = Math.min(Math.max(delta, 0), 0.1); return 1 - Math.exp(-speed * clamped)`.
- Update `CameraRig.jsx` `useFrame((state, delta) => ...)` to use `dampFactor(3.2, delta)` for camera position lerp and `dampFactor(4.0, delta)` for pointer tilt.

- [ ] **Step 4: Run full lint, test, and build verification**

Run: `npm run lint && npm test && npm run build`
Expected: `oxlint` 0 warnings/0 errors, all tests PASS, and `vite build` succeeds cleanly.

- [ ] **Step 5: Commit**

```bash
git add src/components/scene/CameraRig.jsx src/components/scene/sceneConfig.js src/components/scene/sceneConfig.test.js
git commit -m "perf: use frame-rate-independent damping in CameraRig"
```
