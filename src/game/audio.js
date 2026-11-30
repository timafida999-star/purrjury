let ctx = null

function getCtx() {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone({ type = 'sine', from, to, start = 0, dur = 0.2, gain = 0.3, filter }) {
  const c = getCtx()
  if (!c) return
  const t = c.currentTime + start
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(from, t)
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  let node = o
  if (filter) {
    const f = c.createBiquadFilter()
    f.type = 'lowpass'
    f.frequency.value = filter
    o.connect(f)
    node = f
  }
  node.connect(g).connect(c.destination)
  o.start(t)
  o.stop(t + dur + 0.05)
}

export function gavel() {
  tone({ type: 'triangle', from: 210, to: 55, dur: 0.14, gain: 0.55 })
  tone({ type: 'triangle', from: 200, to: 50, start: 0.2, dur: 0.16, gain: 0.6 })
}

export function meow() {
  const c = getCtx()
  if (!c) return
  const t = c.currentTime
  const o = c.createOscillator()
  const f = c.createBiquadFilter()
  const g = c.createGain()
  o.type = 'sawtooth'
  o.frequency.setValueAtTime(520, t)
  o.frequency.linearRampToValueAtTime(880, t + 0.16)
  o.frequency.linearRampToValueAtTime(430, t + 0.5)
  f.type = 'bandpass'
  f.frequency.setValueAtTime(900, t)
  f.frequency.linearRampToValueAtTime(1600, t + 0.18)
  f.frequency.linearRampToValueAtTime(700, t + 0.5)
  f.Q.value = 4
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(0.35, t + 0.05)
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55)
  o.connect(f).connect(g).connect(c.destination)
  o.start(t)
  o.stop(t + 0.6)
}

export function thought() {
  tone({ from: 300, to: 1100, dur: 0.28, gain: 0.18 })
  tone({ from: 600, to: 1500, start: 0.08, dur: 0.24, gain: 0.1 })
}

export function select() {
  tone({ type: 'square', from: 660, to: 990, dur: 0.07, gain: 0.08, filter: 2200 })
}

export function fanfare() {
  ;[523, 659, 784, 1047].forEach((f, i) => tone({ type: 'triangle', from: f, start: i * 0.12, dur: 0.35, gain: 0.25 }))
}

export function doom() {
  ;[392, 370, 349, 262].forEach((f, i) => tone({ type: 'sawtooth', from: f, start: i * 0.22, dur: 0.4, gain: 0.12, filter: 900 }))
}

export function achievement() {
  ;[784, 1175].forEach((f, i) => tone({ type: 'sine', from: f, start: 0.5 + i * 0.14, dur: 0.45, gain: 0.22 }))
}
