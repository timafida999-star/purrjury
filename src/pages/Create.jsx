import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../game/store'
import CatAvatar from '../components/CatAvatar'
import { accessories, coats, crimes, eyeColors, patterns, personalities } from '../game/content'
import { createGame, randomName } from '../game/engine'

const pick = (list) => list[Math.floor(Math.random() * list.length)]

export default function Create() {
  const { state, dispatch, play } = useGame()
  const navigate = useNavigate()
  const [cat, setCat] = useState(() => ({
    name: randomName(),
    coat: pick(coats).id,
    pattern: pick(patterns).id,
    eyes: pick(eyeColors).id,
    accessory: 'bowtie',
    personality: personalities[0].id,
  }))
  const [crimeId, setCrimeId] = useState(crimes[0].id)
  const [preview, setPreview] = useState('neutral')
  const inTrial = state.game && state.game.phase !== 'done'

  const update = (key, value) => {
    play('select')
    setCat((c) => ({ ...c, [key]: value }))
    setPreview(pick(['happy', 'smug', 'shock', 'neutral']))
  }

  const randomize = () => {
    play('meow')
    setCat({
      name: randomName(),
      coat: pick(coats).id,
      pattern: pick(patterns).id,
      eyes: pick(eyeColors).id,
      accessory: pick(accessories).id,
      personality: pick(personalities).id,
    })
    setCrimeId(pick(crimes).id)
  }

  const start = (e) => {
    e.preventDefault()
    const name = cat.name.trim() || randomName()
    dispatch({ type: 'NEW_CASE', game: createGame({ ...cat, name }, crimeId) })
    play('gavel')
    navigate('/trial')
  }

  const persona = personalities.find((p) => p.id === cat.personality)

  return (
    <form className="create" onSubmit={start}>
      <div className="create-preview">
        <div className="preview-card">
          <span className="kicker">Defendant</span>
          <div className="preview-cat" onClick={() => { play('meow'); setPreview('happy') }}>
            <CatAvatar cat={cat} mood={preview} size={240} />
          </div>
          <h2>{cat.name || 'Unnamed cat'}</h2>
          <p className="muted">
            {persona.icon} {persona.name}
          </p>
          <button type="button" className="btn btn-ghost" onClick={randomize}>🎲 Randomise everything</button>
        </div>
        {inTrial && <p className="warn">Starting a new case will replace the one in progress.</p>}
      </div>

      <div className="create-form">
        <section className="panel">
          <h3>1. Name the accused</h3>
          <div className="name-row">
            <input value={cat.name} maxLength={24} onChange={(e) => setCat((c) => ({ ...c, name: e.target.value }))} placeholder="e.g. Sir Fluffington" aria-label="Cat name" />
            <button type="button" className="btn btn-small" onClick={() => update('name', randomName())}>🎲</button>
          </div>
        </section>

        <section className="panel">
          <h3>2. Appearance</h3>
          <label className="field-label">Coat</label>
          <div className="swatches">
            {coats.map((c) => (
              <button type="button" key={c.id} className={`swatch ${cat.coat === c.id ? 'active' : ''}`} style={{ background: c.color }} onClick={() => update('coat', c.id)} aria-label={c.name} title={c.name} />
            ))}
          </div>
          <label className="field-label">Pattern</label>
          <div className="chips">
            {patterns.map((p) => (
              <button type="button" key={p.id} className={`chip ${cat.pattern === p.id ? 'active' : ''}`} onClick={() => update('pattern', p.id)}>{p.name}</button>
            ))}
          </div>
          <label className="field-label">Eyes</label>
          <div className="swatches">
            {eyeColors.map((c) => (
              <button type="button" key={c.id} className={`swatch swatch-eye ${cat.eyes === c.id ? 'active' : ''}`} style={{ background: c.color }} onClick={() => update('eyes', c.id)} aria-label={c.name} title={c.name} />
            ))}
          </div>
          <label className="field-label">Courtroom attire</label>
          <div className="chips">
            {accessories.map((a) => (
              <button type="button" key={a.id} className={`chip ${cat.accessory === a.id ? 'active' : ''}`} onClick={() => update('accessory', a.id)}>{a.name}</button>
            ))}
          </div>
        </section>

        <section className="panel">
          <h3>3. Personality</h3>
          <div className="cards cards-persona">
            {personalities.map((p) => (
              <button type="button" key={p.id} className={`card ${cat.personality === p.id ? 'active' : ''}`} onClick={() => update('personality', p.id)}>
                <span className="card-icon">{p.icon}</span>
                <b>{p.name}</b>
                <small>{p.desc}</small>
              </button>
            ))}
          </div>
        </section>

        <section className="panel">
          <h3>4. The crime</h3>
          <div className="cards cards-crime">
            {crimes.map((c) => (
              <button type="button" key={c.id} className={`card ${crimeId === c.id ? 'active' : ''}`} onClick={() => { play('select'); setCrimeId(c.id) }}>
                <span className="card-icon">{c.icon}</span>
                <b>{c.title}</b>
                <small>Accused of {c.charge}.</small>
              </button>
            ))}
          </div>
        </section>

        <button type="submit" className="btn btn-gold btn-big">🔨 Begin the trial</button>
      </div>
    </form>
  )
}
