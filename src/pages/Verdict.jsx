import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useGame } from '../game/store'
import VerdictCard, { downloadSvgAsPng } from '../components/VerdictCard'
import ThoughtTree from '../components/ThoughtTree'
import { getEnding } from '../game/engine'
import { endings } from '../game/content'

const confettiColors = ['#f2c14e', '#e0628a', '#5aa9e6', '#5fbf6a', '#9b7bff']

export default function Verdict() {
  const { state, dispatch, play } = useGame()
  const navigate = useNavigate()
  const card = useRef(null)
  const [busy, setBusy] = useState(false)
  const g = state.game
  const ending = g?.endingId ? getEnding(g.endingId) : null
  const unlocked = new Set(state.archive.map((a) => a.endingId)).size

  useEffect(() => {
    if (ending) play(ending.good ? 'fanfare' : 'doom')
  }, [ending, play])

  if (!g || g.phase !== 'done') return <Navigate to={g ? '/trial' : '/new'} replace />

  const download = async () => {
    setBusy(true)
    try {
      await downloadSvgAsPng(card.current, `purrjury-${g.caseNo}.png`)
    } finally {
      setBusy(false)
    }
  }

  const again = () => {
    dispatch({ type: 'ABANDON' })
    navigate('/new')
  }

  return (
    <div className="verdict">
      {ending.good && (
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 40 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, background: confettiColors[i % 5], animationDelay: `${(i % 10) * 0.25}s`, animationDuration: `${3 + (i % 4)}s` }} />
          ))}
        </div>
      )}
      <div className="verdict-head">
        <span className="kicker">The court has reached a verdict</span>
        <h1 className={ending.good ? 'good' : 'bad'}>
          {ending.icon} {ending.title}
        </h1>
        <p>{ending.sentence}</p>
        <p className="muted small">
          Endings unlocked: {unlocked}/{endings.length}
        </p>
      </div>
      <div className="verdict-grid">
        <div className="verdict-card-wrap">
          <VerdictCard ref={card} game={g} />
          <div className="verdict-actions">
            <button className="btn btn-gold" onClick={download} disabled={busy}>
              {busy ? 'Printing…' : '⬇️ Download verdict (PNG)'}
            </button>
            <button className="btn btn-ghost" onClick={again}>🐾 New case</button>
            <Link to="/archive" className="btn btn-ghost">📜 Case archive</Link>
          </div>
        </div>
        <div className="verdict-tree">
          <ThoughtTree game={g} autoScroll={false} />
        </div>
      </div>
    </div>
  )
}
