import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import { applyEffects, computeEnding, effectsFor, optionEffects, STAGE_COUNT, MAX_THOUGHTS } from './engine'
import { detectLang, locales } from '../i18n'
import { findNewAchievements } from './achievements'
import * as audio from './audio'
import { hasVoice, speak, stopSpeech } from './speech'
import { calm, duck, setTension, startMusic, stopMusic } from './music'

const KEY = 'purrjury-v1'
const base = { game: null, archive: [], muted: false, voice: true, music: true, lang: null, achievements: {} }

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    const saved = raw ? { ...base, ...JSON.parse(raw) } : base
    return { ...saved, lang: locales[saved.lang] ? saved.lang : detectLang() }
  } catch {
    return { ...base, lang: detectLang() }
  }
}

const checkForced = (stats) => (stats.p <= 0 ? 'contempt' : stats.c >= 100 ? 'mistrial' : null)

function reducer(state, action) {
  const g = state.game
  switch (action.type) {
    case 'NEW_CASE':
      return { ...state, game: action.game }
    case 'CHOOSE': {
      if (!g || g.phase !== 'prompt') return state
      const effects = optionEffects(g, action.key)
      if (!effects) return state
      if (action.key === 'galaxy' && g.history[g.stage].thoughts.length < MAX_THOUGHTS) return state
      const { inCharacter, multiplier } = effectsFor(action.key, g.cat.personality)
      const { stats, deltas } = applyEffects(g.stats, effects, multiplier)
      const history = g.history.map((h, i) => (i === g.stage ? { ...h, chosen: action.key, deltas, inCharacter } : h))
      return {
        ...state,
        game: {
          ...g,
          stats,
          history,
          phase: 'reply',
          forced: checkForced(stats),
          galaxyUsed: g.galaxyUsed + (action.key === 'galaxy' ? 1 : 0),
          thoughtDeltas: null,
        },
      }
    }
    case 'OVERTHINK': {
      if (!g || g.phase !== 'prompt') return state
      const rec = g.history[g.stage]
      if (rec.thoughts.length >= MAX_THOUGHTS) return state
      const { stats, deltas } = applyEffects(g.stats, { p: -6, c: 4 })
      const history = g.history.map((h, i) => (i === g.stage ? { ...h, thoughts: [...h.thoughts, action.text] } : h))
      const forced = checkForced(stats)
      return {
        ...state,
        game: {
          ...g,
          stats,
          history,
          overthinks: g.overthinks + 1,
          thoughtDeltas: deltas,
          forced,
          interrupted: Boolean(forced),
          phase: forced ? 'reply' : 'prompt',
        },
      }
    }
    case 'NEXT': {
      if (!g || g.phase !== 'reply') return state
      if (g.forced || g.stage >= STAGE_COUNT - 1) {
        const endingId = g.forced || computeEnding(g)
        const finishedAt = Date.now()
        const done = { ...g, phase: 'done', endingId, finishedAt }
        const entry = { id: g.id, caseNo: g.caseNo, endingId, cat: g.cat, crimeId: g.crimeId, stats: g.stats, date: finishedAt, lang: action.lang, game: done }
        const archive = [entry, ...state.archive.filter((a) => a.id !== g.id)].slice(0, 60)
        const fresh = findNewAchievements(done, archive, state.achievements)
        const achievements = { ...state.achievements }
        fresh.forEach((id) => {
          achievements[id] = finishedAt
        })
        return { ...state, game: { ...done, newAchievements: fresh }, archive, achievements }
      }
      return {
        ...state,
        game: {
          ...g,
          stage: g.stage + 1,
          phase: 'prompt',
          thoughtDeltas: null,
          history: [...g.history, { thoughts: [], chosen: null, deltas: null, inCharacter: false }],
        },
      }
    }
    case 'ABANDON':
      return { ...state, game: null }
    case 'CLEAR_ARCHIVE':
      return { ...state, archive: [] }
    case 'SET_LANG':
      return locales[action.lang] ? { ...state, lang: action.lang } : state
    case 'TOGGLE_MUSIC':
      return { ...state, music: !state.music }
    case 'TOGGLE_VOICE':
      return { ...state, voice: !state.voice }
    case 'TOGGLE_MUTE':
      return { ...state, muted: !state.muted }
    default:
      return state
  }
}

const GameContext = createContext(null)

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      return
    }
  }, [state])

  const play = useCallback(
    (name) => {
      if (!state.muted && audio[name]) audio[name]()
    },
    [state.muted],
  )

  useEffect(() => {
    document.documentElement.lang = state.lang
  }, [state.lang])

  const say = useCallback(
    (text, speaker, onEnd) => {
      if (state.muted || !state.voice || !hasVoice(state.lang)) return false
      duck(true)
      speak(text, speaker, state.lang, () => {
        duck(false)
        onEnd?.()
      })
      return true
    },
    [state.muted, state.voice, state.lang],
  )

  useEffect(() => {
    if (state.muted || !state.voice) stopSpeech()
  }, [state.muted, state.voice])

  const musicOn = state.music && !state.muted
  useEffect(() => {
    if (!musicOn) {
      stopMusic()
      return
    }
    const begin = () => startMusic()
    begin()
    window.addEventListener('pointerdown', begin, { once: true })
    window.addEventListener('keydown', begin, { once: true })
    return () => {
      window.removeEventListener('pointerdown', begin)
      window.removeEventListener('keydown', begin)
    }
  }, [musicOn])

  const tension = state.game && state.game.phase !== 'done' ? state.game.stats.p : null
  useEffect(() => {
    if (tension === null) calm()
    else setTension(tension)
  }, [tension])

  const L = locales[state.lang] || locales.en
  const value = useMemo(() => ({ state, dispatch, play, say, L }), [state, play, say, L])
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  return useContext(GameContext)
}
