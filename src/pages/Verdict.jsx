import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useGame } from '../game/store'
import VerdictCard, { downloadSvgAsPng } from '../components/VerdictCard'
import ThoughtTree from '../components/ThoughtTree'
import Replay from '../components/Replay'
import Stamp from '../components/Stamp'
import { ACHIEVEMENTS } from '../game/achievements'
import { getEnding } from '../game/engine'
import { endings } from '../game/content'
import { fill } from '../i18n'

const confettiColors = ['#f2c14e', '#e0628a', '#5aa9e6', '#5fbf6a', '#9b7bff']

export default function Verdict() {
  const { state, dispatch, play, L } = useGame()
  const u = L.ui
  const navigate = useNavigate()
  const card = useRef(null)
  const [busy, setBusy] = useState(false)
  const [replay, setReplay] = useState(false)
  const g = state.game
  const endingId = g?.endingId
  const ending = endingId ? getEnding(endingId, L) : null
  const good = ending?.good
  const unlocked = new Set(state.archive.map((a) => a.endingId)).size

  const fresh = g?.newAchievements || []
  const hasFresh = fresh.length > 0

  useEffect(() => {
    if (!endingId) return
    play(good ? 'fanfare' : 'doom')
    if (hasFresh) play('achievement')
  }, [endingId, good, hasFresh, play])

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
        <Stamp text={ending.good ? L.stamps.free : L.stamps.guilty} tone={ending.good ? 'green' : 'red'} big />
        <span className="kicker">{u.reached}</span>
        <h1 className={ending.good ? 'good' : 'bad'}>
          {ending.icon} {ending.title}
        </h1>
        <p>{ending.sentence}</p>
        <p className="muted small">{fill(u.unlockedCount, { n: unlocked, total: endings.length })}</p>
        <button className="btn btn-gold btn-replay" onClick={() => setReplay(true)}>{u.watchReplay}</button>
      </div>
      {fresh.length > 0 && (
        <div className="toasts" aria-live="polite">
          {fresh.map((id, i) => {
            const ach = ACHIEVEMENTS.find((a) => a.id === id)
            const [title, desc] = L.achievements[id]
            return (
              <div key={id} className="toast" style={{ animationDelay: `${0.6 + i * 0.35}s` }}>
                <span className="toast-icon">{ach.icon}</span>
                <div>
                  <small>{u.achNew}</small>
                  <b>{title}</b>
                  <em>{desc}</em>
                </div>
              </div>
            )
          })}
        </div>
      )}
      {replay && <Replay game={g} onClose={() => setReplay(false)} />}
      <div className="verdict-grid">
        <div className="verdict-card-wrap">
          <VerdictCard ref={card} game={g} />
          <div className="verdict-actions">
            <button className="btn btn-gold" onClick={download} disabled={busy}>
              {busy ? u.printing : u.download}
            </button>
            <button className="btn btn-ghost" onClick={again}>{u.newCase}</button>
            <Link to="/archive" className="btn btn-ghost">{u.archiveBtn}</Link>
          </div>
        </div>
        <div className="verdict-tree">
          <ThoughtTree game={g} autoScroll={false} />
        </div>
      </div>
    </div>
  )
}
