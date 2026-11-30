import { Link } from 'react-router-dom'
import { useGame } from '../game/store'
import { statColors } from '../game/engine'
import { tagColors } from '../game/content'

export default function HowTo() {
  const { L } = useGame()
  const u = L.ui
  return (
    <div className="howto">
      <div className="page-head">
        <span className="kicker">{u.howKicker}</span>
        <h1>{u.howTitle}</h1>
      </div>

      <ol className="steps">
        {u.howSteps.map(([bold, rest]) => (
          <li key={bold}>
            <b>{bold}</b> {rest}
          </li>
        ))}
      </ol>

      <section className="howto-grid">
        <div className="panel">
          <h3>{u.statsTitle}</h3>
          {Object.entries(statColors).map(([k, m]) => (
            <p key={k}>
              <b style={{ color: m.color }}>{m.icon} {L.stats[k][0]}.</b> {u.statText[k]}
            </p>
          ))}
        </div>
        <div className="panel">
          <h3>{u.stylesTitle}</h3>
          {Object.entries(tagColors).map(([k, color]) => (
            <p key={k}>
              <span className="pill" style={{ background: color }}>{L.tags[k]}</span> {u.styleText[k]}
            </p>
          ))}
        </div>
      </section>
      <Link to="/new" className="btn btn-gold btn-big">{u.openCase}</Link>
    </div>
  )
}
