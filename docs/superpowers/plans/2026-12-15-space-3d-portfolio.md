# Space-Themed Interactive 3D Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, space-themed interactive 3D portfolio for Nitisak Houngaloune with an animated orbital 3D scene, interactive project detail modal, Web Audio hover/select polish, and deployment configuration.

**Architecture:** The app separates the 3D WebGL layer (`src/components/scene/`) from the HUD overlay (`src/components/ui/`), driven by a central project/section data model (`src/data/projects.js`) and a zero-dependency Web Audio synthesizer (`src/utils/soundFx.js`). Selecting a project or section updates React state in `src/App.jsx`, which smoothly transitions the 3D camera/planet accent and opens an accessible detail panel.

**Tech Stack:** Vite 6, React 19, Three.js, `@react-three/fiber`, `@react-three/drei`, Tailwind CSS v4, Vitest + React Testing Library, Web Audio API.

**Spec:** Derived from user requirements in conversation (space-themed interactive 3D portfolio, repo cleanup + syntax fix, project detail modal, responsive layout, sound/hover polish, deployment setup).

## Global Constraints

- Keep existing Tailwind CSS v4 (`@tailwindcss/vite`) and Vite 6 setup; do not add heavy UI component libraries.
- All interactive UI controls must be keyboard-accessible (`Tab`, `Enter`, `Escape` to close modals) and responsive across mobile (`375px`) and desktop (`1280px+`).
- Web Audio effects must default to safe browser behavior (never throw if `AudioContext` is blocked or missing, and provide a visible Mute/Unmute toggle).
- Production build (`npm run build`) and unit/component tests (`npm test`) must pass with zero errors.

## Review Focus

- `node_modules` is currently tracked in git from `first commit`; `.gitignore` alone will not untrack already-committed files unless `git rm -r --cached node_modules` is run.
- `AudioContext` is undefined in `jsdom` and may start in `suspended` state in browsers before a user gesture; `soundFx.js` must guard both.
- WebGL context creation can fail on headless/low-GPU devices or `jsdom`; `SpaceScene` must render a graceful fallback rather than crashing the page.
- `ProjectDetailModal` must trap/return focus cleanly and close on `Escape` or backdrop click without triggering background 3D pointer events unintentionally.
- Mobile viewports (`< 768px`) must not clip the HUD nav or modal content inside `h-screen overflow-hidden`.

---

### Task 1: Repo Cleanup, Syntax Fix, and Test Harness

**Files:**
- Create: `.gitignore`
- Modify: `package.json`
- Modify: `vite.config.js`
- Modify: `index.html`
- Modify: `src/App.jsx`
- Test: `src/App.test.jsx`

**Interfaces:**
- Produces: Working `npm test` (Vitest + jsdom) and `npm run build` commands, clean git working tree ignoring `node_modules/` and `dist/`.

- [ ] **Step 1: Add `.gitignore` and untrack `node_modules`**

Create `.gitignore` containing:
```gitignore
node_modules/
dist/
.vite/
*.local
.DS_Store
```
Run: `git rm -r --cached node_modules`
Expected: `node_modules/` files staged for removal from git index (files remain on disk).

- [ ] **Step 2: Fix syntax error in `src/App.jsx` and update `index.html` title**

Remove the stray `})` on line 31 of `src/App.jsx` so `FloatingStructure` compiles, and update `<title>` in `index.html` to `Nitisak Houngaloune | Space 3D Portfolio`.

- [ ] **Step 3: Install Vitest and Testing Library**

Run: `npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom`
Add `"test": "vitest run"` to `package.json` `"scripts"`, and add `test: { environment: 'jsdom', globals: true }` to `vite.config.js`.

- [ ] **Step 4: Write a smoke test in `src/App.test.jsx` and run it**

```jsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }) => <div data-testid="r3f-canvas">{children}</div>,
  useFrame: vi.fn(),
}))

vi.mock('@react-three/drei', () => ({
  Text: () => null,
  useGLTF: () => ({ scene: {} }),
  Stars: () => null,
}))

import App from './App'

describe('App smoke test', () => {
  it('renders portfolio header', () => {
    render(<App />)
    expect(screen.getByText(/Nitisak HOUNGALOUNE/i)).toBeTruthy()
  })
})
```
Run: `npm test`
Expected: PASS (1 test passing).

- [ ] **Step 5: Verify Vite build and commit**

Run: `npm run build`
Expected: `dist/` built cleanly with exit code 0.
```bash
git add .gitignore package.json package-lock.json vite.config.js index.html src/App.jsx src/App.test.jsx
git commit -m "chore: fix App syntax error, ignore node_modules, and add Vitest"
```

---

### Task 2: Space Portfolio Data Model

**Files:**
- Create: `src/data/projects.js`
- Test: `src/data/projects.test.js`

**Interfaces:**
- Produces:
  - `PROJECTS`: array of project objects (`id`, `code`, `title`, `tech`, `sector`, `summary`, `highlights`, `links`, `accentColor`, `scenePreset`)
  - `SECTIONS`: array of HUD navigation sections (`'projects' | 'about' | 'contact'`)
  - `getProjectById(id: string): Project | undefined`

- [ ] **Step 1: Write the failing test in `src/data/projects.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { PROJECTS, SECTIONS, getProjectById } from './projects'

describe('projects data', () => {
  it('defines at least 3 space-themed portfolio projects with scene presets', () => {
    expect(PROJECTS.length).toBeGreaterThanOrEqual(3)
    for (const project of PROJECTS) {
      expect(project.id).toBeTruthy()
      expect(project.title).toBeTruthy()
      expect(project.sector).toBeTruthy()
      expect(project.accentColor).toMatch(/^#/)
      expect(project.scenePreset.cameraPosition).toHaveLength(3)
      expect(project.highlights.length).toBeGreaterThan(0)
    }
  })

  it('looks up projects by id and returns undefined for unknown id', () => {
    expect(getProjectById(PROJECTS[0].id)?.title).toBe(PROJECTS[0].title)
    expect(getProjectById('non-existent')).toBeUndefined()
  })

  it('includes projects, about, and contact sections', () => {
    expect(SECTIONS.map((s) => s.id)).toEqual(['projects', 'about', 'contact'])
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/data/projects.test.js`
Expected: FAIL with module not found `./projects`.

- [ ] **Step 3: Implement `src/data/projects.js`**

Define `PROJECTS` (for `IoT Home Controller`, `Algorithm Visualizer`, `Sentiment Analysis`, each mapped to a space sector like `ORBITAL-01`, `TRAJECTORY-02`, `SIGNAL-03`, distinct `accentColor`, and `scenePreset: { cameraPosition, orbitSpeed, ringTilt }`), `SECTIONS`, and `getProjectById(id)`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/data/projects.test.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/projects.js src/data/projects.test.js
git commit -m "feat: add space portfolio projects and sections data model"
```

---

### Task 3: Space 3D Scene Components

**Files:**
- Create: `src/components/scene/sceneConfig.js`
- Create: `src/components/scene/StarfieldBackground.jsx`
- Create: `src/components/scene/PlanetSystem.jsx`
- Create: `src/components/scene/CameraRig.jsx`
- Create: `src/components/scene/SpaceScene.jsx`
- Test: `src/components/scene/sceneConfig.test.js`

**Interfaces:**
- Consumes: `Project` shape from `src/data/projects.js`
- Produces:
  - `getTargetCameraState(activeProject: Project | null): { position: [number, number, number], accentColor: string, orbitSpeed: number }`
  - `SpaceScene({ activeProject }: { activeProject: Project | null })`

- [ ] **Step 1: Write the failing test in `src/components/scene/sceneConfig.test.js`**

```js
import { describe, it, expect } from 'vitest'
import { DEFAULT_CAMERA_STATE, getTargetCameraState } from './sceneConfig'
import { PROJECTS } from '../../data/projects'

describe('getTargetCameraState', () => {
  it('returns default deep-space camera state when no project is selected', () => {
    expect(getTargetCameraState(null)).toEqual(DEFAULT_CAMERA_STATE)
  })

  it('returns project camera position and accent color when a project is active', () => {
    const project = PROJECTS[0]
    const state = getTargetCameraState(project)
    expect(state.position).toEqual(project.scenePreset.cameraPosition)
    expect(state.accentColor).toBe(project.accentColor)
    expect(state.orbitSpeed).toBe(project.scenePreset.orbitSpeed)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/scene/sceneConfig.test.js`
Expected: FAIL with module not found `./sceneConfig`.

- [ ] **Step 3: Implement `sceneConfig.js` and the 3D scene components**

- `sceneConfig.js`: export `DEFAULT_CAMERA_STATE` (`position: [0, 0, 10]`, `accentColor: '#38bdf8'`, `orbitSpeed: 0.15`) and `getTargetCameraState(activeProject)`.
- `StarfieldBackground.jsx`: render `@react-three/drei` `<Stars radius={80} depth={50} count={3000} factor={4} saturation={0.4} fade speed={0.8} />` plus subtle ambient/rim nebula point lights.
- `PlanetSystem.jsx`: render a central wireframe/shaded planet core, tilted orbital ring (`torusGeometry`), and 2 orbiting satellite nodes whose emissive/accent color and rotation speed respond to `activeProject`.
- `CameraRig.jsx`: smoothly lerp `state.camera.position` toward `target.position` and apply subtle pointer parallax (`state.pointer`).
- `SpaceScene.jsx`: wrap `<Canvas>` in a React ErrorBoundary that renders a CSS starfield gradient fallback if WebGL fails, and compose `StarfieldBackground`, `PlanetSystem`, and `CameraRig` inside `<Suspense fallback={null}>`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/components/scene/sceneConfig.test.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/scene/
git commit -m "feat: add space 3D scene components and camera config"
```

---

### Task 4: Web Audio Synthesizer for Hover & Select Polish

**Files:**
- Create: `src/utils/soundFx.js`
- Test: `src/utils/soundFx.test.js`

**Interfaces:**
- Produces:
  - `playHoverTone(muted?: boolean): void`
  - `playSelectTone(muted?: boolean): void`
  - `playCloseTone(muted?: boolean): void`

- [ ] **Step 1: Write the failing test in `src/utils/soundFx.test.js`**

```js
import { describe, it, expect, vi, afterEach } from 'vitest'
import { playHoverTone, playSelectTone, playCloseTone } from './soundFx'

describe('soundFx', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('does not throw when AudioContext is unavailable', () => {
    vi.stubGlobal('AudioContext', undefined)
    expect(() => playHoverTone(false)).not.toThrow()
    expect(() => playSelectTone(false)).not.toThrow()
    expect(() => playCloseTone(false)).not.toThrow()
  })

  it('does not invoke AudioContext when muted is true', () => {
    const ctor = vi.fn()
    vi.stubGlobal('AudioContext', ctor)
    playHoverTone(true)
    playSelectTone(true)
    expect(ctor).not.toHaveBeenCalled()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/utils/soundFx.test.js`
Expected: FAIL with module not found `./soundFx`.

- [ ] **Step 3: Implement `src/utils/soundFx.js`**

Lazily create a shared `AudioContext` (checking `typeof window !== 'undefined' && window.AudioContext`), resume if `suspended`, and trigger short, subtle sine/triangle oscillator envelopes for hover (`520Hz -> 640Hz`, 45ms), select (`440Hz -> 880Hz`, 90ms), and close (`420Hz -> 240Hz`, 70ms).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run src/utils/soundFx.test.js`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/utils/soundFx.js src/utils/soundFx.test.js
git commit -m "feat: add Web Audio hover and select sound effects"
```

---

### Task 5: Responsive HUD, Navigation & Project Detail Modal

**Files:**
- Create: `src/components/ui/ProjectDetailModal.jsx`
- Create: `src/components/ui/SectionPanel.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `PROJECTS`, `SECTIONS`, `SpaceScene`, `playHoverTone`, `playSelectTone`, `playCloseTone`
- Produces:
  - `ProjectDetailModal({ project, onClose, onSelectAdjacent })`
  - `SectionPanel({ activeSection })`
  - Updated `App` with responsive HUD (`min-h-screen` on mobile, `md:h-screen`), section switcher, mute toggle, and project detail modal.

- [ ] **Step 1: Write failing tests in `src/App.test.jsx`**

Add tests for:
1. Clicking a project button (e.g. `IoT Home Controller`) opens the `role="dialog"` modal with its sector, summary, and highlights.
2. Pressing `Escape` or clicking the Close button closes the modal.
3. Switching to the `About` and `Contact` tabs renders the corresponding section content.
4. Clicking the Sound Mute/Unmute button toggles `aria-pressed`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/App.test.jsx`
Expected: FAIL (modal, section tabs, and mute toggle not implemented yet).

- [ ] **Step 3: Implement `ProjectDetailModal.jsx`, `SectionPanel.jsx`, and update `src/App.jsx`**

- `ProjectDetailModal.jsx`: render an accessible `role="dialog" aria-modal="true"` overlay with `Escape` key listener, backdrop click-to-close, sector tag, tech stack badges, bullet highlights, Prev/Next mission buttons, and Close button.
- `SectionPanel.jsx`: render `About` (computer engineering bio + space-telemetry card) and `Contact` (email/GitHub/LinkedIn action links) panels.
- `src/App.jsx`: wire `activeProject`, `activeSection`, and `muted` state; render `SpaceScene` in the background; make the HUD responsive (`min-h-screen md:h-screen overflow-y-auto md:overflow-hidden p-6 md:p-12`).

- [ ] **Step 4: Run all tests and build**

Run: `npm test`
Expected: All tests PASS.
Run: `npm run build`
Expected: Production bundle succeeds cleanly.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/ src/App.jsx src/App.test.jsx
git commit -m "feat: add responsive space HUD, section panels, and project detail modal"
```

---

### Task 6: Deployment Setup & Final Verification

**Files:**
- Create: `.github/workflows/deploy.yml`
- Create: `README.md`

**Interfaces:**
- Produces: Automated GitHub Pages deployment workflow on push to `main` and concise `README.md` with local dev, test, and build instructions.

- [ ] **Step 1: Add `.github/workflows/deploy.yml` for static Vite deployment**

Configure workflow with `actions/checkout@v4`, `actions/setup-node@v4` (Node 20), `npm ci`, `npm test`, `npm run build`, and `actions/deploy-pages@v4` uploading `dist/`.

- [ ] **Step 2: Create `README.md`**

Document project overview, stack, commands (`npm run dev`, `npm test`, `npm run build`), and deployment notes.

- [ ] **Step 3: Run final verification**

Run: `npm test`
Run: `npm run build`
Expected: All tests pass and `dist/` builds without warnings/errors.

- [ ] **Step 4: Commit**

```bash
git add .github/workflows/deploy.yml README.md
git commit -m "chore: add GitHub Pages deployment workflow and README"
```
