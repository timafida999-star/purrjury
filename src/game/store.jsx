import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react'
import { applyEffects, buildStage, computeEnding, effectsFor, STAGE_COUNT, MAX_THOUGHTS } from './engine'
import * as audio from './audio'

const KEY = 'purrjury-v1'
const base = { game: null, archive: [], muted: false }

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...base, ...JSON.parse(raw) }
  } catch {
    return base
  }
  return base
}

const checkForced = (stats) => (stats.p <= 0 ? 'contempt' : stats.c >= 100 ? 'mistrial' : null)

function reducer(state, action) {
  const g = state.game
  switch (action.type) {
    case 'NEW_CASE':
      return { ...state, game: action.game }
    case 'CHOOSE': {
      if (!g || g.phase !== 'prompt') return state
      const opt = buildStage(g).options.find((o) => o.key === action.key)
      if (!opt) return state
      const { inCharacter, multiplier } = effectsFor(opt, g.cat.personality)
      const { stats, deltas } = applyEffects(g.stats, opt.effects, multiplier)
      const history = g.history.map((h, i) => (i === g.stage ? { ...h, chosen: opt.key, deltas, inCharacter } : h))
      return {
        ...state,
        game: {
          ...g,
          stats,
          history,
          phase: 'reply',
          forced: checkForced(stats),
          galaxyUsed: g.galaxyUsed + (opt.key === 'galaxy' ? 1 : 0),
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
        const entry = { id: g.id, caseNo: g.caseNo, endingId, cat: g.cat, crimeId: g.crimeId, stats: g.stats, date: finishedAt }
        return {
          ...state,
          game: { ...g, phase: 'done', endingId, finishedAt },
          archive: [entry, ...state.archive.filter((a) => a.id !== g.id)].slice(0, 60),
        }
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

  const value = useMemo(() => ({ state, dispatch, play }), [state, play])
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  return useContext(GameContext)
}
