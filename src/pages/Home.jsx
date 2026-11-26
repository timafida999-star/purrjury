import { Link } from 'react-router-dom'
import { useGame } from '../game/store'
import CatAvatar from '../components/CatAvatar'
import { endings } from '../game/content'
import { getCrime } from '../game/engine'

const heroCats = [
  { name: 'Barsik', coat: 'ginger', pattern: 'tabby', eyes: 'green', accessory: 'bowtie' },
  { name: 'Duchess', coat: 'black', pattern: 'tuxedo', eyes: 'amber', accessory: 'crown' },
  { name: 'Mochi', coat: 'cream', pattern: 'calico', eyes: 'blue', accessory: 'glasses' },
]

export default function Home() {
  const { state } = useGame()
  const g = state.game
  const inTrial = g && g.phase !== 'done'
  const unlocked = new Set(state.archive.map((a) => a.endingId)).size

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <span className="kicker">The cat court is now in session</span>
          <h1>
            Every cat is innocent <em>until proven overthinking.</em>
          </h1>
          <p>
            Build your defendant, pick the crime, and survive five stages of the most dramatic trial in feline history.
            Every answer grows the case tree — and every time your cat overthinks, it sprouts a new spiral of “what if…”.
          </p>
          <div className="hero-actions">
            {inTrial ? (
              <Link to="/trial" className="btn btn-gold">Resume case {g.caseNo}</Link>
            ) : (
              <Link to="/new" className="btn btn-gold">Open a new case</Link>
            )}
            <Link to="/how" className="btn btn-ghost">How it works</Link>
          </div>
          {inTrial && (
            <p className="muted small">
              {g.cat.name} is still standing trial for {getCrime(g.crimeId).title.toLowerCase()}.
            </p>
          )}
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-gavel">🔨</div>
          {heroCats.map((c, i) => (
            <div key={c.name} className={`hero-cat hero-cat-${i}`}>
              <CatAvatar cat={c} mood={['smug', 'neutral', 'happy'][i]} size={i === 1 ? 230 : 160} />
            </div>
          ))}
          <div className="bubble bubble-1">What if the mug had it coming?</div>
          <div className="bubble bubble-2">Objection! 🐾</div>
        </div>
      </section>

      <section className="features">
        <article className="feature">
          <span>🐱</span>
          <h3>Design the defendant</h3>
          <p>Coat, pattern, eyes, a tiny crown — and a personality that changes which answers hit hardest.</p>
        </article>
        <article className="feature">
          <span>🌳</span>
          <h3>Watch the case grow</h3>
          <p>Your trial is drawn live as a tree: the trunk you chose, the leaves you didn’t, the thoughts you spiralled into.</p>
        </article>
        <article className="feature">
          <span>🌀</span>
          <h3>Overthink on purpose</h3>
          <p>Each spiral annoys the judge — but three in a row unlock a secret galaxy-brain defence.</p>
        </article>
        <article className="feature">
          <span>📜</span>
          <h3>Collect the verdicts</h3>
          <p>
            {endings.length} endings, from majestic acquittal to the cone of shame. You have unlocked {unlocked}.
          </p>
        </article>
      </section>
    </div>
  )
}
