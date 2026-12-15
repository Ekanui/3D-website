import { useEffect } from 'react'

export function ProjectDetailModal({ project, onClose, onSelectAdjacent }) {
  useEffect(() => {
    if (!project) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/75 backdrop-blur-md p-4 sm:p-6 pointer-events-auto"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="mission-modal-title"
        className="w-full max-w-xl rounded-xl border border-slate-700/80 bg-slate-900/95 p-6 sm:p-8 text-slate-100 shadow-2xl normal-case"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: project.accentColor }}
              />
              <span className="text-sky-400">{project.sector}</span>
              <span className="text-slate-500">/ {project.code}</span>
            </div>
            <h2
              id="mission-modal-title"
              className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-white"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close mission details"
            className="rounded-md border border-slate-700 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-slate-300 hover:border-sky-400 hover:text-white transition-colors"
          >
            Close [ESC]
          </button>
        </div>

        <p className="mt-3 font-mono text-xs uppercase tracking-wider text-sky-300">
          {project.tech}
        </p>

        <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
          {project.summary}
        </p>

        <ul className="mt-5 space-y-2 border-t border-slate-800 pt-4 text-sm text-slate-300">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onSelectAdjacent(-1)}
              className="rounded-md border border-slate-700 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-slate-300 hover:border-sky-400 hover:text-white transition-colors"
            >
              Prev Mission
            </button>
            <button
              type="button"
              onClick={() => onSelectAdjacent(1)}
              className="rounded-md border border-slate-700 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-slate-300 hover:border-sky-400 hover:text-white transition-colors"
            >
              Next Mission
            </button>
          </div>

          <div className="flex gap-2">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-sky-500/20 border border-sky-400/50 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-sky-200 hover:bg-sky-500/30 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
