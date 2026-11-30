import { crimes, twists, personalities, endings, catNames, catNamesLocal } from './content'
import { fill } from '../i18n'

export const STAGE_COUNT = 5
export const MAX_THOUGHTS = 3
export const START_STATS = { s: 50, p: 60, d: 50, c: 20 }
export const TAG_ORDER = ['logic', 'drama', 'chaos', 'lazy', 'cute']

export const statColors = {
  s: { icon: '🐦', color: '#f29bb0' },
  p: { icon: '⚖️', color: '#5aa9e6' },
  d: { icon: '🎩', color: '#d4a24c' },
  c: { icon: '🌪️', color: '#f0643c' },
}

const STAGES = [
  {
    speaker: 'judge',
    options: {
      logic: ['judge', { s: 4, p: 10, d: 8, c: 0 }],
      drama: ['jury', { s: 12, p: -8, d: -4, c: 6 }],
      chaos: ['judge', { s: -4, p: -16, d: 6, c: 18 }],
      lazy: ['judge', { s: 6, p: -6, d: 10, c: 0 }],
      cute: ['jury', { s: 15, p: 0, d: -2, c: 0 }],
      galaxy: ['judge', { s: 14, p: -6, d: 16, c: 10 }],
    },
  },
  {
    speaker: 'prosecutor',
    options: {
      logic: ['prosecutor', { s: 4, p: 8, d: 6, c: 0 }],
      drama: ['jury', { s: 8, p: -4, d: 4, c: 6 }],
      chaos: ['prosecutor', { s: 2, p: -8, d: 0, c: 12 }],
      lazy: ['judge', { s: 3, p: -6, d: 12, c: 0 }],
      cute: ['prosecutor', { s: 12, p: 2, d: -4, c: 0 }],
      galaxy: ['prosecutor', { s: 10, p: -4, d: 14, c: 8 }],
    },
  },
  {
    speaker: 'witness',
    options: {
      logic: ['witness', { s: 4, p: 8, d: 6, c: 0 }],
      drama: ['judge', { s: 12, p: -6, d: -6, c: 4 }],
      chaos: ['witness', { s: -8, p: -10, d: 8, c: 16 }],
      lazy: ['witness', { s: 4, p: -4, d: 10, c: 0 }],
      cute: ['witness', { s: 14, p: 0, d: -2, c: 0 }],
      galaxy: ['witness', { s: 10, p: -6, d: 14, c: 6 }],
    },
  },
  {
    speaker: 'narrator',
    options: {
      logic: ['judge', { s: 6, p: 12, d: 12, c: -6 }],
      drama: ['jury', { s: 10, p: -8, d: 6, c: 10 }],
      chaos: ['narrator', { s: -6, p: -18, d: -4, c: 24 }],
      lazy: ['narrator', { s: 2, p: 4, d: 10, c: 0 }],
      cute: ['judge', { s: 14, p: 4, d: -2, c: 4 }],
      galaxy: ['prosecutor', { s: 12, p: -4, d: 14, c: 8 }],
    },
  },
  {
    speaker: 'judge',
    options: {
      logic: ['jury', { s: 6, p: 10, d: 10, c: 0 }],
      drama: ['judge', { s: 14, p: -12, d: 4, c: 4 }],
      chaos: ['narrator', { s: -10, p: -14, d: 12, c: 20 }],
      lazy: ['jury', { s: 6, p: -2, d: 12, c: 0 }],
      cute: ['jury', { s: 18, p: 2, d: -6, c: 0 }],
      galaxy: ['judge', { s: 16, p: -2, d: 16, c: 8 }],
    },
  },
]

const pick = (list) => list[Math.floor(Math.random() * list.length)]
const clamp = (v) => Math.max(0, Math.min(100, v))

export const getCrime = (id, L) => {
  const base = crimes.find((c) => c.id === id) || crimes[0]
  return { ...base, ...L.crimes[base.id] }
}
export const getTwist = (id, L) => {
  const base = twists.find((t) => t.id === id) || twists[0]
  return { ...base, ...L.twists[base.id] }
}
export const getPersonality = (id, L) => {
  const base = personalities.find((p) => p.id === id) || personalities[0]
  const [name, desc] = L.personalities[base.id]
  return { ...base, name, desc }
}
export const getEnding = (id, L) => {
  const base = endings.find((e) => e.id === id) || endings[endings.length - 1]
  const [title, sentence] = L.endings[base.id]
  return { ...base, title, sentence }
}
export const randomName = (lang) => pick(catNamesLocal[lang] || catNames)

export function createGame(cat, crimeId) {
  return {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
    caseNo: `PJ-${Math.floor(1000 + Math.random() * 9000)}`,
    cat,
    crimeId,
    twistId: pick(twists).id,
    stage: 0,
    phase: 'prompt',
    stats: { ...START_STATS },
    history: [{ thoughts: [], chosen: null, deltas: null, inCharacter: false }],
    overthinks: 0,
    galaxyUsed: 0,
    forced: null,
    interrupted: false,
    thoughtDeltas: null,
    startedAt: Date.now(),
  }
}

export function buildStage(game, L, index = game.stage) {
  const crime = getCrime(game.crimeId, L)
  const twist = getTwist(game.twistId, L)
  const record = game.history[index] || { thoughts: [] }
  const def = STAGES[index]
  const loc = L.stage[index]
  const vars = {
    name: game.cat.name,
    charge: crime.charge,
    evidence: crime.evidence,
    w: crime.witness,
    testimony: crime.testimony,
    intro: twist.intro,
    thing: twist.thing,
    thingAcc: twist.thingAcc,
    act: twist.act,
  }
  const unlocked = record.thoughts.length >= MAX_THOUGHTS
  const keys = unlocked ? [...TAG_ORDER, 'galaxy'] : TAG_ORDER
  const nameOf = (speaker) => (speaker === 'witness' ? crime.witness : L.speakers[speaker])

  return {
    index,
    title: L.stages[index],
    speaker: def.speaker,
    speakerName: nameOf(def.speaker),
    text: fill(loc.text, vars),
    unlocked,
    options: keys.map((key) => {
      const [speaker, effects] = def.options[key]
      const [text, reply] = loc.options[key]
      return {
        key,
        tag: key === 'galaxy' ? 'brain' : key,
        text: fill(text, vars),
        effects,
        reply: { speaker, name: nameOf(speaker), text: fill(reply, vars) },
      }
    }),
  }
}

export function optionEffects(game, key) {
  const def = STAGES[game.stage].options[key]
  return def ? def[1] : null
}

export function applyEffects(stats, effects, multiplier = { up: 1, down: 1 }) {
  const next = { ...stats }
  const deltas = {}
  Object.entries(effects).forEach(([k, v]) => {
    if (!v) return
    const scaled = Math.round(v * (v > 0 ? multiplier.up : multiplier.down))
    const before = next[k]
    next[k] = clamp(before + scaled)
    deltas[k] = next[k] - before
  })
  return { stats: next, deltas }
}

export function effectsFor(key, personalityId) {
  const tag = (personalities.find((p) => p.id === personalityId) || personalities[0]).tag
  const inCharacter = key === tag
  return { inCharacter, multiplier: inCharacter ? { up: 1.5, down: 0.5 } : { up: 1, down: 1 } }
}

export function nextThoughtId(game, L) {
  const record = game.history[game.stage]
  const level = Math.min(record.thoughts.length, L.thoughts.length - 1)
  const used = new Set(game.history.flatMap((h) => h.thoughts))
  const ids = L.thoughts[level].map((_, i) => `${level}-${i}`)
  const fresh = ids.filter((id) => !used.has(id))
  return pick(fresh.length ? fresh : ids)
}

export function thoughtText(id, game, L) {
  const m = /^(\d)-(\d+)$/.exec(id)
  if (!m) return id
  const t = L.thoughts[+m[1]]?.[+m[2]]
  if (!t) return id
  return fill(t, { thing: getCrime(game.crimeId, L).thing, name: game.cat.name })
}

export function computeEnding(game) {
  const { s, p, d, c } = game.stats
  if (p <= 0) return 'contempt'
  if (c >= 100) return 'mistrial'
  if (game.overthinks >= 8 && game.galaxyUsed >= 2) return 'ascended'
  if (s >= 75 && d >= 70) return 'majestic'
  if (s >= 75) return 'cuteness'
  if (p >= 70 && d >= 55) return 'technicality'
  if (c >= 70) return 'legend'
  if (d <= 20) return 'shame'
  if (s >= 50) return 'service'
  return 'notuna'
}

export function interruptLine(game, L) {
  if (game.forced === 'mistrial') return { speaker: 'narrator', name: L.speakers.narrator, text: L.interrupt.mistrial }
  return { speaker: 'judge', name: L.speakers.judge, text: L.interrupt.contempt }
}

export function currentLine(game, L) {
  if (!game || game.phase === 'done') return null
  if (game.phase === 'prompt') {
    const stage = buildStage(game, L)
    return { speaker: stage.speaker, name: stage.speakerName, text: stage.text }
  }
  if (game.interrupted) return interruptLine(game, L)
  const stage = buildStage(game, L)
  const chosen = stage.options.find((o) => o.key === game.history[game.stage].chosen)
  return chosen ? chosen.reply : null
}

export function moodFor(game) {
  if (game.phase === 'prompt') {
    const thoughts = game.history[game.stage]?.thoughts.length || 0
    return thoughts ? 'shock' : 'neutral'
  }
  if (game.interrupted) return 'shock'
  const rec = game.history[game.stage]
  const map = { cute: 'happy', chaos: 'smug', drama: 'sad', lazy: 'sleepy', logic: 'smug', galaxy: 'happy' }
  return map[rec?.chosen] || 'neutral'
}

export function buildReplay(game, L) {
  const steps = []
  const done = []
  let stats = { ...START_STATS }
  const crime = getCrime(game.crimeId, L)
  const cat = { name: game.cat.name, speaker: 'cat' }

  game.history.forEach((rec, i) => {
    const full = { ...game, stage: i, history: [...done, rec] }
    const stage = buildStage(full, L, i)
    const base = { ...game, stage: i, phase: 'prompt', history: [...done, { ...rec, thoughts: [], chosen: null }] }
    steps.push({ game: base, stage: i, stats, speaker: stage.speaker, name: stage.speakerName, text: stage.text, mood: 'neutral' })

    rec.thoughts.forEach((t, k) => {
      stats = applyEffects(stats, { p: -6, c: 4 }).stats
      const partial = { ...base, history: [...done, { ...rec, thoughts: rec.thoughts.slice(0, k + 1), chosen: null }] }
      steps.push({ game: partial, stage: i, stats, speaker: cat.speaker, name: cat.name, text: thoughtText(t, game, L), mood: 'shock', thinking: true })
    })

    if (rec.chosen) {
      const opt = stage.options.find((o) => o.key === rec.chosen)
      const after = { ...game, stage: i, phase: 'reply', interrupted: false, history: [...done, rec] }
      const mood = moodFor(after)
      steps.push({ game: { ...after, history: [...done, { ...rec, chosen: null }] }, stage: i, stats, speaker: cat.speaker, name: cat.name, text: opt.text, mood })
      Object.entries(rec.deltas || {}).forEach(([k, v]) => {
        stats = { ...stats, [k]: Math.max(0, Math.min(100, stats[k] + v)) }
      })
      steps.push({ game: after, stage: i, stats, speaker: opt.reply.speaker, name: opt.reply.name, text: opt.reply.text, mood, deltas: rec.deltas, tag: opt.tag })
    } else if (game.interrupted) {
      const line = interruptLine(game, L)
      steps.push({ game: { ...base, history: [...done, rec] }, stage: i, stats, ...line, mood: 'shock' })
    }
    done.push(rec)
  })

  const ending = getEnding(game.endingId, L)
  steps.push({
    game,
    stage: game.history.length - 1,
    stats: game.stats,
    speaker: 'judge',
    name: L.speakers.judge,
    text: `${ending.icon} ${ending.title}. ${ending.sentence}`,
    mood: ending.good ? 'happy' : 'sad',
    final: true,
  })
  return steps.map((s) => ({ ...s, witness: crime.emoji }))
}
