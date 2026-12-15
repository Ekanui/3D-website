let sharedAudioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const Ctor = window.AudioContext || window.webkitAudioContext
  if (!Ctor) return null
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor()
  }
  if (sharedAudioCtx.state === 'suspended' && typeof sharedAudioCtx.resume === 'function') {
    sharedAudioCtx.resume().catch(() => {})
  }
  return sharedAudioCtx
}

function playTone({ startHz, endHz, durationSec, gainLevel, type, muted }) {
  if (muted) return
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(startHz, now)
  osc.frequency.exponentialRampToValueAtTime(endHz, now + durationSec)

  gain.gain.setValueAtTime(gainLevel, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec)

  osc.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  osc.stop(now + durationSec)
}

export function playHoverTone(muted = false) {
  playTone({
    startHz: 520,
    endHz: 640,
    durationSec: 0.045,
    gainLevel: 0.03,
    type: 'sine',
    muted,
  })
}

export function playSelectTone(muted = false) {
  playTone({
    startHz: 440,
    endHz: 880,
    durationSec: 0.09,
    gainLevel: 0.05,
    type: 'triangle',
    muted,
  })
}

export function playCloseTone(muted = false) {
  playTone({
    startHz: 420,
    endHz: 240,
    durationSec: 0.07,
    gainLevel: 0.04,
    type: 'sine',
    muted,
  })
}
