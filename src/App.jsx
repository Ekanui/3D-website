import { useState, useCallback, lazy, Suspense } from 'react'
import { PROJECTS, SECTIONS, getSectionById } from './data/projects'
import { getActiveSubjectId, resolveSubjectSelection } from './data/subjects'
import { ProjectDetailModal } from './components/ui/ProjectDetailModal'
import { SectionPanel } from './components/ui/SectionPanel'

const SpaceScene = lazy(() =>
  import('./components/scene/SpaceScene').then((mod) => ({
    default: mod.SpaceScene,
  }))
)


export default function App() {
  const [activeSection, setActiveSection] = useState('projects')
  const [selectedProject, setSelectedProject] = useState(null)
  const activeSubjectId = getActiveSubjectId({ activeSection, selectedProject })
  const activeSectionData = getSectionById(activeSection)

  const handleSelectProject = useCallback(
    (project) => {
      setSelectedProject(project)
    },
    []
  )

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null)
  }, [])

  const handleSelectAdjacent = useCallback(
    (offset) => {
      if (!selectedProject) return
      const currentIdx = PROJECTS.findIndex((p) => p.id === selectedProject.id)
      const nextIdx = (currentIdx + offset + PROJECTS.length) % PROJECTS.length
      setSelectedProject(PROJECTS[nextIdx])
    },
    [selectedProject]
  )

  const handleSwitchSection = useCallback(
    (sectionId) => {
      setActiveSection(sectionId)
      setSelectedProject(null)
    },
    []
  )

  const handleSelectSubject = useCallback((subjectId) => {
    const selection = resolveSubjectSelection(subjectId)
    if (!selection) return
    setActiveSection(selection.sectionId)
    setSelectedProject(selection.project)
  }, [])

  return (
    <div className="relative w-full min-h-screen md:h-screen bg-slate-950 text-white overflow-y-auto md:overflow-hidden font-sans uppercase">
      {/* 3D Space Background */}
      <div className="fixed inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-slate-950" />}>
          <SpaceScene
            activeSubjectId={activeSubjectId}
            onSelectSubject={handleSelectSubject}
          />
        </Suspense>
      </div>

      {/* Space HUD Overlay */}
      <div className="relative z-10 w-full min-h-screen md:h-full p-6 sm:p-8 md:p-12 flex flex-col justify-between gap-8 pointer-events-none">
        <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pointer-events-auto">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter">
              Nitisak HOUNGALOUNE
            </h1>
            <p className="text-sky-400 font-mono text-xs sm:text-sm tracking-widest mt-2">
              // Computer Engineer · Deep-Space Portfolio
            </p>
          </div>

          <nav aria-label="Sections" className="flex flex-wrap items-center gap-2 pointer-events-auto">
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id
              return (
                <button
                  key={section.id}
                  type="button"
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => handleSwitchSection(section.id)}
                  className={`rounded-md border px-3 py-1.5 font-mono text-xs tracking-wider transition-colors ${
                    isActive
                      ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                      : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-sky-400/60 hover:text-white'
                  }`}
                >
                  {section.label}
                </button>
              )
            })}
          </nav>
        </header>

        <main className="my-auto">
          {activeSection === 'projects' ? (
            <nav
              aria-label="Mission Projects"
              className="flex flex-col gap-3 sm:gap-4 w-full max-w-xs sm:max-w-sm pointer-events-auto"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                // {getSectionById('projects').label}
              </p>
              {PROJECTS.map((item) => {
                const isSelected = selectedProject?.id === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectProject(item)}
                    className={`group text-left border-l-4 pl-5 sm:pl-6 py-3.5 sm:py-4 bg-slate-900/50 backdrop-blur-md transition-all hover:translate-x-2 ${
                      isSelected
                        ? 'border-sky-400 bg-slate-900/80 translate-x-1'
                        : 'border-slate-700 hover:border-sky-400'
                    }`}
                  >
                    <span className="block font-mono text-[10px] tracking-widest text-sky-400/80">
                      {item.sector} · {item.code}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold group-hover:text-sky-300">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      {item.tech}
                    </p>
                  </button>
                )
              })}
            </nav>
          ) : (
            <SectionPanel activeSection={activeSection} />
          )}
        </main>

        <footer className="flex flex-wrap items-center justify-between gap-2 pointer-events-auto">
          <p className="text-slate-400 font-mono text-xs italic">
            System Status: {selectedProject ? `Tracking ${selectedProject.sector}` : 'Orbital Standby'}
          </p>
          <p className="text-slate-400 font-mono text-xs">
            {activeSectionData.hint}
          </p>
        </footer>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={handleCloseModal}
        onSelectAdjacent={handleSelectAdjacent}
      />
    </div>
  )
}
