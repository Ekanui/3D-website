import { PROJECTS, SECTIONS } from './projects'

export const BIG_PLANET_RADIUS = 1.5

export const SUBJECT_PLANETS = [
  {
    id: 'iot-home-controller',
    label: PROJECTS[0].title,
    sectionId: 'projects',
    projectId: 'iot-home-controller',
    accentColor: PROJECTS[0].accentColor,
    shape: 'octahedron',
    position: [3.4, 1.9, 0],
    radius: 0.42,
  },
  {
    id: 'algorithm-visualizer',
    label: PROJECTS[1].title,
    sectionId: 'projects',
    projectId: 'algorithm-visualizer',
    accentColor: PROJECTS[1].accentColor,
    shape: 'torusKnot',
    position: [4.6, -0.3, -1],
    radius: 0.5,
  },
  {
    id: 'sentiment-analysis',
    label: PROJECTS[2].title,
    sectionId: 'projects',
    projectId: 'sentiment-analysis',
    accentColor: PROJECTS[2].accentColor,
    shape: 'dodecahedron',
    position: [3.0, -2.2, 0.5],
    radius: 0.45,
  },
  {
    id: 'about',
    label: SECTIONS.find((section) => section.id === 'about').label,
    sectionId: 'about',
    projectId: null,
    accentColor: '#fbbf24',
    shape: 'sphere',
    position: [-0.6, 2.8, -0.5],
    radius: 0.4,
  },
  {
    id: 'contact',
    label: SECTIONS.find((section) => section.id === 'contact').label,
    sectionId: 'contact',
    projectId: null,
    accentColor: '#34d399',
    shape: 'tetrahedron',
    position: [-0.2, -2.9, 0.5],
    radius: 0.4,
  },
]

export function getSubjectById(id) {
  return SUBJECT_PLANETS.find((planet) => planet.id === id)
}

export function getActiveSubjectId({ activeSection, selectedProject }) {
  if (selectedProject) return selectedProject.id
  if (activeSection !== 'projects') return activeSection
  return null
}

export function resolveSubjectSelection(subjectId) {
  const subject = getSubjectById(subjectId)
  if (!subject) return null

  const project = subject.projectId
    ? PROJECTS.find((item) => item.id === subject.projectId) ?? null
    : null
  return { sectionId: subject.sectionId, project }
}
