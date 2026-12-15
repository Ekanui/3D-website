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
