import { useEffect, useMemo, useRef, useState } from 'react'
import { useGame } from '../game/store'
import { buildReplay } from '../game/engine'
import { stopSpeech } from '../game/speech'
import Courtroom from './Courtroom'
import ThoughtTree from './ThoughtTree'
import StatBars from './StatBars'
import Stamp from './Stamp'

export default function Replay({ game, onClose }) {
  const { L, say } = useGame()
  const u = L.ui
  const steps = useMemo(() => buildReplay(game, L), [game, L])
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const step = steps[Math.min(index, steps.length - 1)]
  const atEnd = index >= steps.length - 1
  const closeRef = useRef(onClose)

  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!playing) return
    let cancelled = false
    let timer
    const advance = () => {
      if (cancelled) return
      if (atEnd) setPlaying(false)
      else setIndex((i) => i + 1)
    }
    const spoke = say(step.text, step.speaker, () => {
      timer = setTimeout(advance, 450)
    })
    if (!spoke) timer = setTimeout(advance, Math.min(6500, Math.max(2200, 900 + step.text.length * 38)))
    return () => {
      cancelled = true
      clearTimeout(timer)
      stopSpeech()
    }
  }, [index, playing, step, atEnd, say])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current()
      if (e.key === ' ') {
        e.preventDefault()
        setPlaying((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      stopSpeech()
    }
  }, [])

  const restart = () => {
    setIndex(0)
    setPlaying(true)
  }

  const toggle = () => {
    if (atEnd && !playing) restart()
    else setPlaying((p) => !p)
  }

  const judgeMood = step.stats.p <= 30 ? 'angry' : step.stats.p >= 70 ? 'pleased' : 'neutral'

  return (
    <div className="replay-backdrop" role="dialog" aria-modal="true" aria-label={u.replayTitle} onClick={onClose}>
      <div className="replay" onClick={(e) => e.stopPropagation()}>
        <div className="replay-head">
          <span className={`rec ${playing ? 'on' : ''}`}>● REC</span>
          <h3>
            {u.replayTitle} · {game.caseNo}
          </h3>
          <span className="replay-stage">{L.stages[step.stage]}</span>
          <button className="replay-close" onClick={onClose} aria-label={u.replayClose}>
            ✕
          </button>
        </div>
        <div className="replay-grid">
          <div className="replay-main">
            <div className="scene replay-scene">
              {step.tag && <Stamp key={`r${index}`} text={L.stamps[step.tag]} tone={step.tag === 'chaos' ? 'red' : step.tag === 'brain' ? 'purple' : step.tag === 'logic' ? 'blue' : 'pink'} />}
              {step.final && <Stamp key="final" text={step.mood === 'happy' ? L.stamps.free : L.stamps.guilty} tone={step.mood === 'happy' ? 'green' : 'red'} big />}
              <Courtroom
                cat={game.cat}
                catMood={step.mood}
                judgeMood={step.final ? (step.mood === 'happy' ? 'pleased' : 'angry') : judgeMood}
                sympathy={step.stats.s}
                speaker={step.speaker}
                stage={step.stage}
                twistId={game.twistId}
                witness={step.witness}
                thinking={Boolean(step.thinking)}
                labels={u}
              />
              <div key={index} className={`subtitle speaker-${step.speaker} ${step.final ? 'subtitle-final' : ''}`}>
                <b>{step.name}</b>
                <span>{step.text}</span>
              </div>
            </div>
            <StatBars stats={step.stats} deltas={step.deltas} deltaKey={`r${index}`} />
            <div className="replay-controls">
              <button className="btn btn-small" onClick={restart}>{u.replayRestart}</button>
              <button className="btn btn-gold" onClick={toggle}>{playing ? u.replayPause : u.replayPlay}</button>
              <input
                type="range"
                min="0"
                max={steps.length - 1}
                value={index}
                onChange={(e) => {
                  setIndex(Number(e.target.value))
                  setPlaying(false)
                }}
                aria-label={u.replayTitle}
              />
              <span className="replay-count">
                {index + 1}/{steps.length}
              </span>
            </div>
          </div>
          <div className="replay-tree">
            <ThoughtTree game={step.game} />
          </div>
        </div>
      </div>
    </div>
  )
}
