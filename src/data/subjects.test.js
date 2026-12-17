import { describe, it, expect } from 'vitest'
import { PROJECTS, SECTIONS } from './projects'
import { SCENE_HALF_WIDTH } from '../components/scene/sceneConfig'
import {
  BIG_PLANET_RADIUS,
  SUBJECT_PLANETS,
  getSubjectById,
  getActiveSubjectId,
  resolveSubjectSelection,
} from './subjects'

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])

describe('SUBJECT_PLANETS', () => {
  it('has one planet per project plus Pilot and Comms, each with its own id and shape', () => {
    const ids = SUBJECT_PLANETS.map((p) => p.id)
    expect(ids).toEqual([...PROJECTS.map((p) => p.id), 'about', 'contact'])
    expect(new Set(SUBJECT_PLANETS.map((p) => p.shape)).size).toBe(ids.length)
  })

  it('takes labels, colours and sections from the project data and the navbar', () => {
    for (const p of SUBJECT_PLANETS) {
      if (p.projectId) {
        const project = PROJECTS.find((x) => x.id === p.projectId)
        expect(p.label).toBe(project.title)
        expect(p.accentColor).toBe(project.accentColor)
        expect(p.sectionId).toBe('projects')
      } else {
        expect(p.label).toBe(SECTIONS.find((s) => s.id === p.id).label)
        expect(p.sectionId).toBe(p.id)
      }
    }
  })

  it('lays planets out clear of each other, the big planet, the left-hand cards and the view edge', () => {
    for (const p of SUBJECT_PLANETS) {
      expect(p.position).toHaveLength(3)
      expect(p.radius).toBeGreaterThanOrEqual(0.3)
      expect(p.radius).toBeLessThanOrEqual(0.6)
      expect(p.position[0]).toBeGreaterThanOrEqual(-1)
      expect(Math.abs(p.position[0]) + p.radius).toBeLessThanOrEqual(SCENE_HALF_WIDTH)
      expect(Math.hypot(...p.position) - p.radius - BIG_PLANET_RADIUS).toBeGreaterThanOrEqual(1)
    }
    for (let i = 0; i < SUBJECT_PLANETS.length; i++) {
      for (let j = i + 1; j < SUBJECT_PLANETS.length; j++) {
        const a = SUBJECT_PLANETS[i], b = SUBJECT_PLANETS[j]
        expect(dist(a.position, b.position) - a.radius - b.radius).toBeGreaterThanOrEqual(1.5)
      }
    }
  })
})

describe('subject helpers', () => {
  it('getSubjectById finds planets and returns undefined otherwise', () => {
    expect(getSubjectById('about')?.label).toBe('Pilot')
    expect(getSubjectById('nope')).toBeUndefined()
  })

  it('getActiveSubjectId prefers the open project, then a non-project section, else null', () => {
    expect(getActiveSubjectId({ activeSection: 'projects', selectedProject: null })).toBeNull()
    expect(getActiveSubjectId({ activeSection: 'projects', selectedProject: PROJECTS[1] })).toBe(PROJECTS[1].id)
    expect(getActiveSubjectId({ activeSection: 'about', selectedProject: null })).toBe('about')
    expect(getActiveSubjectId({ activeSection: 'contact', selectedProject: null })).toBe('contact')
  })

  it('resolveSubjectSelection maps a planet to a section and optional project', () => {
    expect(resolveSubjectSelection(PROJECTS[0].id)).toEqual({ sectionId: 'projects', project: PROJECTS[0] })
    expect(resolveSubjectSelection('about')).toEqual({ sectionId: 'about', project: null })
    expect(resolveSubjectSelection('nope')).toBeNull()
  })
})
