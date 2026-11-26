import { Link } from 'react-router-dom'
import { useGame } from '../game/store'
import CatAvatar from '../components/CatAvatar'
import { endings } from '../game/content'
import { getCrime, getEnding } from '../game/engine'

export default function Archive() {
  const { state, dispatch } = useGame()
  const counts = state.archive.reduce((acc, a) => ({ ...acc, [a.endingId]: (acc[a.endingId] || 0) + 1 }), {})
  const unlocked = Object.keys(counts).length

  const clear = () => {
    if (window.confirm('Shred every case file? This cannot be undone.')) dispatch({ type: 'CLEAR_ARCHIVE' })
  }

  return (
    <div className="archive">
      <div className="page-head">
        <span className="kicker">Case Archive</span>
        <h1>Verdicts collected: {unlocked}/{endings.length}</h1>
        <div className="meter">
          <i style={{ width: `${(unlocked / endings.length) * 100}%` }} />
        </div>
      </div>

      <section className="endings">
        {endings.map((e) => {
          const got = counts[e.id]
          return (
            <article key={e.id} className={`ending ${got ? 'got' : 'locked'} ${e.good ? 'good' : 'bad'}`}>
              <span className="ending-icon">{got ? e.icon : '🔒'}</span>
              <b>{got ? e.title : 'Sealed verdict'}</b>
              <small>{got ? `${e.sentence} · ×${got}` : 'Try a different strategy to unseal this one.'}</small>
            </article>
          )
        })}
      </section>

      <section className="history">
        <div className="history-head">
          <h2>Past cases</h2>
          {state.archive.length > 0 && (
            <button className="link-btn" onClick={clear}>Shred all files</button>
          )}
        </div>
        {state.archive.length === 0 ? (
          <div className="empty">
            <p>No cases yet. The court is suspiciously quiet.</p>
            <Link to="/new" className="btn btn-gold">Open the first case</Link>
          </div>
        ) : (
          <ul className="cases">
            {state.archive.map((a) => {
              const e = getEnding(a.endingId)
              const c = getCrime(a.crimeId)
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
                  <time>{new Date(a.date).toLocaleDateString('en-GB')}</time>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
