const VOLUME = 0.16
const progression = [
  [50, 53, 57],
  [46, 50, 53],
  [43, 46, 50],
  [45, 49, 52],
]
const bassPattern = [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0]
const melody = [74, null, 72, null, 69, null, null, 70, 69, null, 67, null, 65, null, 64, null]

let ctx = null
let master = null
let bus = null
let noise = null
let timer = null
let step = 0
let nextTime = 0
let intensity = 0
let target = 0
let playing = false

const mtof = (m) => 440 * 2 ** ((m - 69) / 12)

function ensure() {
  if (typeof window === 'undefined') return false
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return false
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0
    bus = ctx.createGain()
    bus.gain.value = 1
    const comp = ctx.createDynamicsCompressor()
    bus.connect(master).connect(comp).connect(ctx.destination)
    const len = ctx.sampleRate * 0.5
    noise = ctx.createBuffer(1, len, ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  }
  if (ctx.state === 'suspended') ctx.resume()
  return true
}

function note(t, { freq, type = 'triangle', dur = 0.15, gain = 0.1, cutoff = 4000, glide }) {
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  const f = ctx.createBiquadFilter()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur)
  f.type = 'lowpass'
  f.frequency.value = cutoff
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + 0.008)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(f).connect(g).connect(bus)
  o.start(t)
  o.stop(t + dur + 0.02)
}

function hat(t, gain) {
  const src = ctx.createBufferSource()
  const f = ctx.createBiquadFilter()
  const g = ctx.createGain()
  src.buffer = noise
  f.type = 'highpass'
  f.frequency.value = 7000
  g.gain.setValueAtTime(gain, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04)
  src.connect(f).connect(g).connect(bus)
  src.start(t)
  src.stop(t + 0.05)
}

function playStep(s, t) {
  const bar = Math.floor(s / 16) % 4
  const pos = s % 16
  const chord = progression[bar]
  const heat = intensity

  if (pos === 0 || pos === 8 || (heat > 0.65 && (pos === 4 || pos === 12))) {
    note(t, { freq: 110, glide: 42, type: 'sine', dur: 0.18, gain: 0.55 })
  }
  if (bassPattern[pos]) {
    note(t, { freq: mtof(chord[0] - 12), type: 'square', dur: 0.2, gain: 0.09, cutoff: 500 + heat * 500 })
  }
  const arpEvery = heat > 0.45 ? 1 : 2
  if (pos % arpEvery === 0) {
    const n = chord[(pos / arpEvery) % 3] + 12
    note(t, { freq: mtof(n), type: 'triangle', dur: 0.09, gain: 0.05 + heat * 0.02 })
  }
  if (pos % (heat > 0.6 ? 2 : 4) === 0) hat(t, 0.03 + heat * 0.03)
  if (pos === 0 && heat > 0.35) {
    chord.forEach((n) => note(t, { freq: mtof(n), type: 'sawtooth', dur: 0.32, gain: 0.025 + heat * 0.02, cutoff: 1400 }))
  }
  if (heat < 0.5 && bar % 2 === 1 && melody[pos]) {
    note(t, { freq: mtof(melody[pos] - (bar === 3 ? 0 : 2)), type: 'sine', dur: 0.28, gain: 0.04 })
  }
  if (heat > 0.8 && bar === 3 && pos >= 12) {
    note(t, { freq: 98, glide: 70, type: 'sine', dur: 0.12, gain: 0.3 })
  }
}

function scheduler() {
  intensity += (target - intensity) * 0.05
  const bpm = 86 + intensity * 56
  const stepDur = 60 / bpm / 4
  while (nextTime < ctx.currentTime + 0.15) {
    playStep(step, nextTime)
    nextTime += stepDur
    step = (step + 1) % 64
  }
}

export function startMusic() {
  if (playing || !ensure()) return
  playing = true
  step = 0
  nextTime = ctx.currentTime + 0.1
  master.gain.cancelScheduledValues(ctx.currentTime)
  master.gain.setValueAtTime(master.gain.value, ctx.currentTime)
  master.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 1.5)
  timer = setInterval(scheduler, 40)
}

export function stopMusic() {
  if (!playing || !ctx) return
  playing = false
  master.gain.cancelScheduledValues(ctx.currentTime)
  master.gain.setValueAtTime(master.gain.value, ctx.currentTime)
  master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6)
  clearInterval(timer)
  timer = null
}

export function setTension(patience) {
  const p = Math.max(0, Math.min(100, patience))
  target = Math.min(1, Math.max(0, (85 - p) / 75))
}

export function calm() {
  target = 0
}

export function duck(on) {
  if (!ctx || !bus) return
  bus.gain.cancelScheduledValues(ctx.currentTime)
  bus.gain.setValueAtTime(bus.gain.value, ctx.currentTime)
  bus.gain.linearRampToValueAtTime(on ? 0.3 : 1, ctx.currentTime + 0.25)
}

export const isMusicPlaying = () => playing
