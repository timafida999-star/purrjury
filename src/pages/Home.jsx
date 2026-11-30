import { Link } from 'react-router-dom'
import { useGame } from '../game/store'
import CatAvatar from '../components/CatAvatar'
import { endings } from '../game/content'
import { getCrime } from '../game/engine'
import { fill } from '../i18n'

const heroCats = [
  { name: 'Barsik', coat: 'ginger', pattern: 'tabby', eyes: 'green', accessory: 'bowtie' },
  { name: 'Duchess', coat: 'black', pattern: 'tuxedo', eyes: 'amber', accessory: 'crown' },
  { name: 'Mochi', coat: 'cream', pattern: 'calico', eyes: 'blue', accessory: 'glasses' },
]

const featureIcons = ['🐱', '🌳', '🌀', '📜']

export default function Home() {
  const { state, L } = useGame()
  const u = L.ui
  const g = state.game
  const inTrial = g && g.phase !== 'done'
  const unlocked = new Set(state.archive.map((a) => a.endingId)).size

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <span className="kicker">{u.homeKicker}</span>
          <h1>
            {u.homeTitleA} <em>{u.homeTitleB}</em>
          </h1>
          <p>{u.homeText}</p>
          <div className="hero-actions">
            {inTrial ? (
              <Link to="/trial" className="btn btn-gold">{fill(u.homeResume, { caseNo: g.caseNo })}</Link>
            ) : (
              <Link to="/new" className="btn btn-gold">{u.homeOpen}</Link>
            )}
            <Link to="/how" className="btn btn-ghost">{u.homeHow}</Link>
          </div>
          {inTrial && <p className="muted small">{fill(u.homeStill, { name: g.cat.name, crime: getCrime(g.crimeId, L).title })}</p>}
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-gavel">🔨</div>
          {heroCats.map((c, i) => (
            <div key={c.name} className={`hero-cat hero-cat-${i}`}>
              <CatAvatar cat={c} mood={['smug', 'neutral', 'happy'][i]} size={i === 1 ? 230 : 160} />
            </div>
          ))}
          <div className="bubble bubble-1">{u.bubble1}</div>
          <div className="bubble bubble-2">{u.bubble2}</div>
        </div>
      </section>

      <section className="features">
        {u.features.map(([title, text], i) => (
          <article key={title} className="feature">
            <span>{featureIcons[i]}</span>
            <h3>{title}</h3>
            <p>{fill(text, { total: endings.length, unlocked })}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
