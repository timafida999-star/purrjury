import { useState } from 'react'
import { Link } from 'react-router-dom'
import Replay from '../components/Replay'
import { ACHIEVEMENTS } from '../game/achievements'
import { useGame } from '../game/store'
import CatAvatar from '../components/CatAvatar'
import { endings } from '../game/content'
import { getCrime, getEnding } from '../game/engine'
import { fill, formatDate } from '../i18n'

export default function Archive() {
  const { state, dispatch, L } = useGame()
  const u = L.ui
  const [watching, setWatching] = useState(null)
  const achCount = ACHIEVEMENTS.filter((a) => state.achievements?.[a.id]).length
  const counts = state.archive.reduce((acc, a) => ({ ...acc, [a.endingId]: (acc[a.endingId] || 0) + 1 }), {})
  const unlocked = Object.keys(counts).length

  const clear = () => {
    if (window.confirm(u.shredConfirm)) dispatch({ type: 'CLEAR_ARCHIVE' })
  }

  return (
    <div className="archive">
      <div className="page-head">
        <span className="kicker">{u.archiveKicker}</span>
        <h1>{fill(u.collected, { n: unlocked, total: endings.length })}</h1>
        <div className="meter">
          <i style={{ width: `${(unlocked / endings.length) * 100}%` }} />
        </div>
      </div>

      <section className="endings">
        {endings.map((base) => {
          const e = getEnding(base.id, L)
          const got = counts[e.id]
          return (
            <article key={e.id} className={`ending ${got ? 'got' : 'locked'} ${e.good ? 'good' : 'bad'}`}>
              <span className="ending-icon">{got ? e.icon : '🔒'}</span>
              <b>{got ? e.title : u.sealed}</b>
              <small>{got ? `${e.sentence} · ×${got}` : u.sealedHint}</small>
            </article>
          )
        })}
      </section>

      <section className="achievements">
        <div className="history-head">
          <h2>{u.achTitle}</h2>
          <span className="muted">{fill(u.achCount, { n: achCount, total: ACHIEVEMENTS.length })}</span>
        </div>
        <div className="ach-grid">
          {ACHIEVEMENTS.map((a) => {
            const got = state.achievements?.[a.id]
            const [title, desc] = L.achievements[a.id]
            return (
              <article key={a.id} className={`ach ${got ? 'got' : 'locked'}`} title={desc}>
                <span className="ach-icon">{a.icon}</span>
                <b>{title}</b>
                <small>{desc}</small>
              </article>
            )
          })}
        </div>
      </section>

      <section className="history">
        <div className="history-head">
          <h2>{u.pastCases}</h2>
          {state.archive.length > 0 && (
            <button className="link-btn" onClick={clear}>{u.shred}</button>
          )}
        </div>
        {state.archive.length === 0 ? (
          <div className="empty">
            <p>{u.empty}</p>
            <Link to="/new" className="btn btn-gold">{u.openFirst}</Link>
          </div>
        ) : (
          <ul className="cases">
            {state.archive.map((a) => {
              const e = getEnding(a.endingId, L)
              const c = getCrime(a.crimeId, L)
              return (
                <li key={a.id} className="case">
                  <CatAvatar cat={a.cat} mood={e.good ? 'happy' : 'sad'} size={64} animated={false} />
                  <div>
                    <b>{a.cat.name}</b>
                    <small>
                      {c.icon} {c.title} · {a.caseNo}
                    </small>
                  </div>
                  <span className={`case-verdict ${e.good ? 'good' : 'bad'}`}>
                    {e.icon} {e.title}
                  </span>
                  <time>{formatDate(a.date, L)}</time>
                  {a.game && (
                    <button className="btn btn-small case-replay" onClick={() => setWatching(a.game)}>{u.replayCase}</button>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </section>
      {watching && <Replay game={watching} onClose={() => setWatching(null)} />}
    </div>
  )
}
