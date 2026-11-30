import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGame } from '../game/store'
import CatAvatar from '../components/CatAvatar'
import { accessories, coats, crimes, eyeColors, patterns, personalities } from '../game/content'
import { createGame, getCrime, getPersonality, randomName } from '../game/engine'
import { fill } from '../i18n'

const pick = (list) => list[Math.floor(Math.random() * list.length)]

export default function Create() {
  const { state, dispatch, play, L } = useGame()
  const u = L.ui
  const navigate = useNavigate()
  const [cat, setCat] = useState(() => ({
    name: randomName(state.lang),
    coat: pick(coats).id,
    pattern: pick(patterns).id,
    eyes: pick(eyeColors).id,
    accessory: 'bowtie',
    personality: personalities[0].id,
  }))
  const [crimeId, setCrimeId] = useState(crimes[0].id)
  const [preview, setPreview] = useState('neutral')
  const inTrial = state.game && state.game.phase !== 'done'
  const nameTouched = useRef(false)
  const firstLang = useRef(state.lang)

  useEffect(() => {
    if (state.lang === firstLang.current || nameTouched.current) return
    firstLang.current = state.lang
    setCat((c) => ({ ...c, name: randomName(state.lang) }))
  }, [state.lang])

  const update = (key, value) => {
    play('select')
    setCat((c) => ({ ...c, [key]: value }))
    setPreview(pick(['happy', 'smug', 'shock', 'neutral']))
  }

  const randomize = () => {
    play('meow')
    setCat({
      name: randomName(state.lang),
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
    const name = cat.name.trim() || randomName(state.lang)
    dispatch({ type: 'NEW_CASE', game: createGame({ ...cat, name }, crimeId) })
    play('gavel')
    navigate('/trial')
  }

  const persona = getPersonality(cat.personality, L)

  return (
    <form className="create" onSubmit={start}>
      <div className="create-preview">
        <div className="preview-card">
          <span className="kicker">{u.defendant}</span>
          <div className="preview-cat" onClick={() => { play('meow'); setPreview('happy') }}>
            <CatAvatar cat={cat} mood={preview} size={240} />
          </div>
          <h2>{cat.name || u.unnamed}</h2>
          <p className="muted">
            {persona.icon} {persona.name}
          </p>
          <button type="button" className="btn btn-ghost" onClick={randomize}>{u.randomize}</button>
        </div>
        {inTrial && <p className="warn">{u.warnReplace}</p>}
      </div>

      <div className="create-form">
        <section className="panel">
          <h3>{u.stepName}</h3>
          <div className="name-row">
            <input value={cat.name} maxLength={24} onChange={(e) => {
              nameTouched.current = true
              setCat((c) => ({ ...c, name: e.target.value }))
            }} placeholder={u.namePlaceholder} aria-label={u.nameAria} />
            <button type="button" className="btn btn-small" onClick={() => update('name', randomName(state.lang))}>🎲</button>
          </div>
        </section>

        <section className="panel">
          <h3>{u.stepLooks}</h3>
          <label className="field-label">{u.coat}</label>
          <div className="swatches">
            {coats.map((c) => (
              <button type="button" key={c.id} className={`swatch ${cat.coat === c.id ? 'active' : ''}`} style={{ background: c.color }} onClick={() => update('coat', c.id)} aria-label={L.coats[c.id]} title={L.coats[c.id]} />
            ))}
          </div>
          <label className="field-label">{u.pattern}</label>
          <div className="chips">
            {patterns.map((p) => (
              <button type="button" key={p.id} className={`chip ${cat.pattern === p.id ? 'active' : ''}`} onClick={() => update('pattern', p.id)}>{L.patterns[p.id]}</button>
            ))}
          </div>
          <label className="field-label">{u.eyes}</label>
          <div className="swatches">
            {eyeColors.map((c) => (
              <button type="button" key={c.id} className={`swatch swatch-eye ${cat.eyes === c.id ? 'active' : ''}`} style={{ background: c.color }} onClick={() => update('eyes', c.id)} aria-label={L.eyes[c.id]} title={L.eyes[c.id]} />
            ))}
          </div>
          <label className="field-label">{u.attire}</label>
          <div className="chips">
            {accessories.map((a) => (
              <button type="button" key={a.id} className={`chip ${cat.accessory === a.id ? 'active' : ''}`} onClick={() => update('accessory', a.id)}>{L.accessories[a.id]}</button>
            ))}
          </div>
        </section>

        <section className="panel">
          <h3>{u.stepPersona}</h3>
          <div className="cards cards-persona">
            {personalities.map((p) => {
              const loc = getPersonality(p.id, L)
              return (
                <button type="button" key={p.id} className={`card ${cat.personality === p.id ? 'active' : ''}`} onClick={() => update('personality', p.id)}>
                  <span className="card-icon">{p.icon}</span>
                  <b>{loc.name}</b>
                  <small>{loc.desc}</small>
                </button>
              )
            })}
          </div>
        </section>

        <section className="panel">
          <h3>{u.stepCrime}</h3>
          <div className="cards cards-crime">
            {crimes.map((c) => {
              const loc = getCrime(c.id, L)
              return (
                <button type="button" key={c.id} className={`card ${crimeId === c.id ? 'active' : ''}`} onClick={() => { play('select'); setCrimeId(c.id) }}>
                  <span className="card-icon">{c.icon}</span>
                  <b>{loc.title}</b>
                  <small>{fill(u.accusedOf, { charge: loc.charge })}</small>
                </button>
              )
            })}
          </div>
        </section>

        <button type="submit" className="btn btn-gold btn-big">{u.begin}</button>
      </div>
    </form>
  )
}
