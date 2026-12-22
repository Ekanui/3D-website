# Code Quality, Performance Optimization & Testing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Split the 1.18 MB Vite bundle into cacheable chunks with lazy-loaded 3D rendering, enforce `oxlint` in CI, fix the `SpaceScene` fallback styling bug, and close component test gaps.

**Architecture:** `App.jsx` will lazy-load `SpaceScene` behind `<Suspense>` so the portfolio HUD paints immediately while Three.js/R3F chunks load asynchronously. `vite.config.js` will configure `rollupOptions.output.manualChunks` to separate React, Three.js, and React Three Fiber vendor bundles. Focused component tests will cover `SpaceScene`, `ProjectDetailModal`, and `SectionPanel`.

**Tech Stack:** Vite 6, React 19, Three.js, `@react-three/fiber`, `@react-three/drei`, Tailwind CSS v4, Vitest, React Testing Library, Oxlint.

**Spec:** Derived from user selection (`Code quality, performance optimization (code-splitting the 1.1MB chunk), and testing`) on `d:\3d-project`.

## Global Constraints

- Keep the existing `base: process.env.GITHUB_ACTIONS ? '/3D-website/' : '/'` configuration in `vite.config.js` intact for GitHub Pages.
- Preserve all existing 27 passing tests in `src/data/projects.test.js`, `src/data/subjects.test.js`, `src/components/scene/sceneConfig.test.js`, and `src/App.test.jsx`.
- Do not change the visual design or behavior of the space HUD or 3D planet system.

## Review Focus

- `React.lazy()` on a named export (`SpaceScene`) requires mapping `{ default: m.SpaceScene }` inside the dynamic `import()`, or Vitest/Vite will throw an invalid element type error at runtime.
- `src/App.test.jsx` mocks `./components/scene/SpaceScene`; lazy-loading `SpaceScene` in `App.jsx` must remain compatible with that mock (wrapping in `<Suspense>`).
- `manualChunks` must not create circular chunk dependencies between `react` and `@react-three/fiber`.
- `oxlint` in `node_modules` may require running via `npx oxlint` or installing `oxlint` if not in `devDependencies`.
- `WebGLErrorBoundary` in `SpaceScene.jsx` currently uses invalid Tailwind class `bg-to-br` instead of `bg-gradient-to-br`.

---

### Task 1: Fix `SpaceScene` Fallback Class & Add `SpaceScene` Tests

**Files:**
- Modify: `src/components/scene/SpaceScene.jsx:21-28`
- Test: `src/components/scene/SpaceScene.test.jsx`

**Interfaces:**
- Consumes: `SpaceScene({ activeSubjectId, onSelectSubject })` from `src/components/scene/SpaceScene.jsx`
- Produces: Verified `WebGLErrorBoundary` fallback (`bg-gradient-to-br`) and `Canvas` prop wiring tests.

- [ ] **Step 1: Write the failing test in `src/components/scene/SpaceScene.test.jsx`**

```jsx
import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'

let shouldThrow = false

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children, camera }) => {
    if (shouldThrow) throw new Error('WebGL context lost')
    return (
      <div data-testid="r3f-canvas" data-fov={camera?.fov}>
        {children}
      </div>
    )
  },
  useFrame: vi.fn(),
}))

vi.mock('@react-three/drei', () => ({
  Stars: () => null,
}))

import { SpaceScene } from './SpaceScene'

afterEach(() => {
  shouldThrow = false
  cleanup()
})

describe('SpaceScene', () => {
  it('renders the R3F Canvas with expected FOV', () => {
    render(<SpaceScene />)
    const canvas = screen.getByTestId('r3f-canvas')
    expect(canvas.getAttribute('data-fov')).toBe('50')
  })

  it('renders gradient fallback when WebGL throws', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    shouldThrow = true
    render(<SpaceScene />)
    const fallback = screen.getByTestId('scene-fallback')
    expect(fallback.className).toContain('bg-gradient-to-br')
    spy.mockRestore()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/scene/SpaceScene.test.jsx`
Expected: FAIL (`expected '... bg-to-br ...' to contain 'bg-gradient-to-br'`).

- [ ] **Step 3: Fix `bg-to-br` to `bg-gradient-to-br` in `src/components/scene/SpaceScene.jsx:25`**

Replace `bg-to-br` with `bg-gradient-to-br`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/components/scene/SpaceScene.test.jsx`
Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/components/scene/SpaceScene.jsx src/components/scene/SpaceScene.test.jsx
git commit -m "fix: correct SpaceScene fallback gradient class and add tests"
```

---

### Task 2: Lazy-Load `SpaceScene` & Configure Vite Code-Splitting

**Files:**
- Modify: `src/App.jsx:1-6,54-59`
- Modify: `vite.config.js:1-17`

**Interfaces:**
- Consumes: `SpaceScene` from `src/components/scene/SpaceScene.jsx`
- Produces: Split vendor chunks (`react-vendor`, `three-vendor`, `r3f-vendor`) and async `SpaceScene` chunk.

- [ ] **Step 1: Lazy-load `SpaceScene` in `src/App.jsx`**

Replace static import of `SpaceScene` with:
```jsx
import { useState, useCallback, lazy, Suspense } from 'react'
const SpaceScene = lazy(() =>
  import('./components/scene/SpaceScene').then((mod) => ({
    default: mod.SpaceScene,
  }))
)
```
Wrap `<SpaceScene ... />` in `<Suspense fallback={<div className="w-full h-full bg-slate-950" />}>`.

- [ ] **Step 2: Add `build.rollupOptions.output.manualChunks` in `vite.config.js`**

Configure `manualChunks(id)` to group `node_modules/three/` into `'three-vendor'`, `node_modules/@react-three/` into `'r3f-vendor'`, and `node_modules/react/` + `node_modules/react-dom/` into `'react-vendor'`.

- [ ] **Step 3: Run tests and production build to verify chunk splitting**

Run: `npm test`
Expected: All tests PASS (including `src/App.test.jsx`).
Run: `npm run build`
Expected: Multiple JS chunks emitted (`react-vendor`, `r3f-vendor`, `three-vendor`, `SpaceScene`, `index`) in `dist/assets/`.

- [ ] **Step 4: Commit**

```bash
git add src/App.jsx vite.config.js
git commit -m "perf: lazy-load SpaceScene and split Three.js vendor chunks"
```

---

### Task 3: Add `lint` Script with `oxlint` & Wire into CI

**Files:**
- Modify: `package.json:6-11`
- Modify: `.github/workflows/deploy.yml:26-28`

**Interfaces:**
- Produces: `npm run lint` script running `oxlint src` and CI lint gate in `.github/workflows/deploy.yml`.

- [ ] **Step 1: Install `oxlint`, add `"lint": "oxlint src"` to `package.json`, and run it**

Run: `npm install -D oxlint && npm run lint`
Expected: Inspect any reported warnings/errors; fix any issues in `src/` if reported.

- [ ] **Step 2: Add `npm run lint` step to `.github/workflows/deploy.yml` before `npm test`**

Insert `- run: npm run lint` before `- run: npm test` in the `build` job.

- [ ] **Step 3: Verify lint, tests, and build pass**

Run: `npm run lint && npm test && npm run build`
Expected: Exit code 0 across all three commands.

- [ ] **Step 4: Commit**

```bash
git add package.json .github/workflows/deploy.yml
git commit -m "chore: add oxlint script and CI lint check"
```

---

### Task 4: Expand Component Tests for `ProjectDetailModal` and `SectionPanel`

**Files:**
- Test: `src/components/ui/ProjectDetailModal.test.jsx`
- Test: `src/components/ui/SectionPanel.test.jsx`

**Interfaces:**
- Consumes: `ProjectDetailModal` from `src/components/ui/ProjectDetailModal.jsx`, `SectionPanel` from `src/components/ui/SectionPanel.jsx`, `PROJECTS` from `src/data/projects.js`
- Produces: Full interaction & rendering coverage for modal navigation, backdrop/close handling, external links, and section panels.

- [ ] **Step 1: Write `src/components/ui/ProjectDetailModal.test.jsx`**

Test:
1. Returns `null` when `project` is `null`.
2. Calls `onSelectAdjacent(-1)` on `Prev Mission` click and `onSelectAdjacent(1)` on `Next Mission` click.
3. Calls `onClose` when clicking `Close [ESC]` or backdrop, and does NOT call `onClose` when clicking inside the dialog card.
4. Renders external links with `target="_blank"` and `rel="noreferrer"`.

- [ ] **Step 2: Write `src/components/ui/SectionPanel.test.jsx`**

Test:
1. Renders `// Pilot` and engineering stack cards for `activeSection="about"`.
2. Renders `// Comms` and `Send Email` / `GitHub` links for `activeSection="contact"`.
3. Returns `null` for `activeSection="projects"` or unknown section.

- [ ] **Step 3: Run full verification suite**

Run: `npm run lint && npm test && npm run build`
Expected: All lint checks, all test files, and production build pass with exit code 0.

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/ProjectDetailModal.test.jsx src/components/ui/SectionPanel.test.jsx
git commit -m "test: add unit tests for ProjectDetailModal and SectionPanel"
```
