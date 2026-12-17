import { getSectionById } from '../../data/projects'

export function SectionPanel({ activeSection }) {
  if (activeSection === 'about') {
    return (
      <section className="max-w-md rounded-xl border border-slate-800 bg-slate-900/70 backdrop-blur-md p-6 normal-case pointer-events-auto">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          // {getSectionById('about').label}
        </p>
        <h2 className="mt-2 text-xl font-bold text-white">
          Systems, Embedded & Interactive Web
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Computer Engineer focused on building resilient real-time systems—from
          C++ MQTT hardware controllers to interactive 3D web interfaces and
          neural-network pipelines.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <span className="block text-slate-500">PRIMARY STACK</span>
            <span className="mt-1 block text-slate-200">React / Three.js / C++</span>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
            <span className="block text-slate-500">PILOT FOCUS</span>
            <span className="mt-1 block text-slate-200">Real-time Systems & Visualization</span>
          </div>
        </div>
      </section>
    )
  }

  if (activeSection === 'contact') {
    return (
      <section className="max-w-md rounded-xl border border-slate-800 bg-slate-900/70 backdrop-blur-md p-6 normal-case pointer-events-auto">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          // {getSectionById('contact').label}
        </p>
        <h2 className="mt-2 text-xl font-bold text-white">
          Open Communication Channels
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Available for engineering collaborations, embedded/IoT builds, and
          interactive 3D web experiences.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 font-mono text-xs uppercase">
          <a
            href="mailto:nitisak@example.com"
            className="rounded-md border border-sky-400/50 bg-sky-500/20 px-4 py-2 text-sky-200 hover:bg-sky-500/30 transition-colors"
          >
            Send Email
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-slate-700 bg-slate-950/60 px-4 py-2 text-slate-200 hover:border-sky-400 transition-colors"
          >
            GitHub
          </a>
        </div>
      </section>
    )
  }

  return null
}
