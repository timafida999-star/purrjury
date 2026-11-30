import { crimes, personalities, endings } from './content'

export const ACHIEVEMENTS = [
  { id: 'first', icon: '🐣', test: (g, a) => a.length >= 1 },
  { id: 'zen', icon: '🧘', test: (g) => g.overthinks === 0 },
  { id: 'bigbrain', icon: '🌌', test: (g) => g.galaxyUsed >= 3 },
  { id: 'nightmare', icon: '😤', test: (g) => g.endingId === 'contempt' },
  { id: 'chaos', icon: '🌪️', test: (g) => g.endingId === 'mistrial' },
  { id: 'crowd', icon: '💖', test: (g) => g.stats.s >= 100 },
  { id: 'untouchable', icon: '🎩', test: (g) => g.stats.d >= 100 },
  { id: 'noshame', icon: '🙈', test: (g) => g.stats.d <= 0 },
  { id: 'method', icon: '🎭', test: (g) => g.history.length === 5 && g.history.every((h) => h.inCharacter) },
  { id: 'ironwill', icon: '🧊', test: (g) => g.history[3]?.chosen === 'logic' },
  { id: 'mastermind', icon: '🗂️', test: (g, a) => new Set(a.map((e) => e.crimeId)).size >= crimes.length },
  { id: 'faces', icon: '🃏', test: (g, a) => new Set(a.map((e) => e.cat.personality)).size >= personalities.length },
  { id: 'collector', icon: '📜', test: (g, a) => new Set(a.map((e) => e.endingId)).size >= 5 },
  { id: 'supreme', icon: '🏛️', test: (g, a) => new Set(a.map((e) => e.endingId)).size >= endings.length },
  { id: 'repeat', icon: '🔟', test: (g, a) => a.length >= 10 },
  { id: 'polyglot', icon: '🌍', test: (g, a) => new Set(a.map((e) => e.lang).filter(Boolean)).size >= 3 },
]

export function findNewAchievements(game, archive, unlocked) {
  return ACHIEVEMENTS.filter((ach) => !unlocked[ach.id] && ach.test(game, archive)).map((ach) => ach.id)
}
