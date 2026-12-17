export const SECTIONS = [
  { id: 'projects', label: 'Missions', hint: 'Select a mission to inspect its details' },
  { id: 'about', label: 'Pilot', hint: 'Pilot profile loaded' },
  { id: 'contact', label: 'Comms', hint: 'Channel open: choose how to reach me' },
]

export const PROJECTS = [
  {
    id: 'iot-home-controller',
    code: 'MSN-01',
    title: 'IoT Home Controller',
    tech: 'C++ / MQTT / ESP32',
    sector: 'ORBITAL-01',
    accentColor: '#38bdf8',
    summary:
      'Low-latency distributed telemetry and device control hub built on MQTT brokers and embedded C++ firmware.',
    highlights: [
      'Real-time bidirectional MQTT command/telemetry loop with sub-50ms local response',
      'Modular node discovery and automatic reconnect watchdog for embedded controllers',
      'Energy-aware state reporting inspired by spacecraft subsystem buses',
    ],
    links: [
      { label: 'Source', href: 'https://github.com' },
    ],
  },
  {
    id: 'algorithm-visualizer',
    code: 'MSN-02',
    title: 'Algorithm Visualizer',
    tech: 'React / Graph & Pathfinding',
    sector: 'TRAJECTORY-02',
    accentColor: '#a855f7',
    summary:
      'Interactive trajectory and graph-search sandbox visualizing A*, Dijkstra, and sorting state transitions step by step.',
    highlights: [
      'Deterministic step-by-step playback with speed scrubbing and live frontier inspection',
      'Weighted obstacle grids demonstrating optimal orbital/navigational pathfinding',
      'Zero-jank state updates decoupled from animation frames',
    ],
    links: [
      { label: 'Source', href: 'https://github.com' },
    ],
  },
  {
    id: 'sentiment-analysis',
    code: 'MSN-03',
    title: 'Sentiment Analysis',
    tech: 'Python / Neural Networks',
    sector: 'SIGNAL-03',
    accentColor: '#22d3ee',
    summary:
      'Deep-learning NLP pipeline classifying incoming text streams for polarity, confidence, and signal drift.',
    highlights: [
      'Tokenization and embedding pipeline trained for noisy real-world text streams',
      'Confidence calibration and batch inference metrics for signal triage',
      'Clean REST inference wrapper ready for live dashboard integration',
    ],
    links: [
      { label: 'Source', href: 'https://github.com' },
    ],
  },
]

export function getProjectById(id) {
  return PROJECTS.find((project) => project.id === id)
}

export function getSectionById(id) {
  return SECTIONS.find((section) => section.id === id)
}
