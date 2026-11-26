import { Link } from 'react-router-dom'
import { statMeta } from '../game/engine'
import { tags } from '../game/content'

const statText = {
  s: 'How much the pigeon jury likes you. High sympathy leads to acquittals.',
  p: 'How long Judge Barkington will put up with you. If it hits 0 — contempt of court.',
  d: 'Your cat’s self-respect. Majestic verdicts need it. Too little means shame.',
  c: 'The amount of mayhem in the room. At 100 the trial collapses into a mistrial.',
}

export default function HowTo() {
  return (
    <div className="howto">
      <div className="page-head">
        <span className="kicker">How to play</span>
        <h1>A short guide to feline justice</h1>
      </div>

      <ol className="steps">
        <li><b>Create the defendant.</b> Choose looks, a personality and a crime. Personality matters: answers that match it are 50% stronger and their downsides are halved (marked ★).</li>
        <li><b>Survive five stages.</b> Arraignment, Evidence, Witness, a random Twist and the Closing statement. Each stage offers five styles of answer.</li>
        <li><b>Overthink when it pays off.</b> The 🌀 button sends your cat into a spiral of “what if…”. Each thought costs 6 patience and adds 4 chaos — but three thoughts unlock a secret galaxy-brain answer.</li>
        <li><b>Read the tree.</b> The case tree records the trunk you walked, the leaves you skipped and every thought bubble. Tap any node to read it.</li>
        <li><b>Collect all verdicts.</b> Ten endings exist. Some need balance, some need chaos, one needs a truly cosmic amount of overthinking.</li>
      </ol>

      <section className="howto-grid">
        <div className="panel">
          <h3>The four stats</h3>
          {Object.entries(statMeta).map(([k, m]) => (
            <p key={k}>
              <b style={{ color: m.color }}>{m.icon} {m.label}.</b> {statText[k]}
            </p>
          ))}
        </div>
        <div className="panel">
          <h3>Answer styles</h3>
          {Object.entries(tags).map(([k, t]) => (
            <p key={k}>
              <span className="pill" style={{ background: t.color }}>{t.label}</span>
              {k === 'logic' && ' Calm and reasonable. The judge loves it.'}
              {k === 'drama' && ' Big emotions. The jury loves it, the judge less so.'}
              {k === 'chaos' && ' Things fall off tables. Dignity up, patience down.'}
              {k === 'lazy' && ' Minimal effort, maximum dignity.'}
              {k === 'cute' && ' Melts the jury, costs a little dignity.'}
              {k === 'brain' && ' Unlocked by overthinking. Strong and very weird.'}
            </p>
          ))}
        </div>
      </section>
      <Link to="/new" className="btn btn-gold btn-big">Open a case</Link>
    </div>
  )
}
