import { useCallback, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useGame } from '../game/store'
import Courtroom from '../components/Courtroom'
import ThoughtTree from '../components/ThoughtTree'
import Typewriter from '../components/Typewriter'
import StatBars from '../components/StatBars'
import { tags } from '../game/content'
import { buildStage, getCrime, getPersonality, getTwist, interruptLine, MAX_THOUGHTS, moodFor, nextThought, STAGE_COUNT, STAGE_TITLES } from '../game/engine'

export default function Trial() {
  const { state, dispatch, play } = useGame()
  const navigate = useNavigate()
  const [tab, setTab] = useState('court')
  const [doneKey, setDoneKey] = useState(null)
  const g = state.game
  const lineKey = g ? `${g.id}-${g.stage}-${g.phase}` : 'none'
  const finishLine = useCallback(() => setDoneKey(lineKey), [lineKey])

  if (!g) return <Navigate to="/new" replace />
  if (g.phase === 'done') return <Navigate to="/verdict" replace />

  const stage = buildStage(g)
  const rec = g.history[g.stage]
  const crime = getCrime(g.crimeId)
  const persona = getPersonality(g.cat.personality)
  const chosen = rec.chosen ? stage.options.find((o) => o.key === rec.chosen) : null
  const line =
    g.phase === 'prompt'
      ? { speaker: stage.speaker, name: stage.speakerName, text: stage.text }
      : g.interrupted
        ? interruptLine(g)
        : { speaker: chosen.reply.speaker, name: chosen.reply.name, text: chosen.reply.text }
  const lineDone = doneKey === lineKey
  const judgeMood = g.stats.p <= 30 ? 'angry' : g.stats.p >= 70 ? 'pleased' : 'neutral'
  const thinking = g.phase === 'prompt' && rec.thoughts.length > 0
  const isLast = g.forced || g.stage >= STAGE_COUNT - 1
  const deltas = g.phase === 'reply' ? (g.interrupted ? g.thoughtDeltas : rec.deltas) : g.thoughtDeltas
  const deltaKey = `${g.stage}-${g.phase}-${rec.thoughts.length}`

  const choose = (key, tag) => {
    dispatch({ type: 'CHOOSE', key })
    play(tag === 'cute' || tag === 'drama' ? 'meow' : tag === 'brain' ? 'thought' : 'select')
  }

  const overthink = () => {
    dispatch({ type: 'OVERTHINK', text: nextThought(g) })
    play('thought')
  }

  const next = () => {
    play('gavel')
    dispatch({ type: 'NEXT' })
    if (isLast) navigate('/verdict')
  }

  const abandon = () => {
    if (window.confirm('Abandon this case? The cat walks free, but no verdict is recorded.')) {
      dispatch({ type: 'ABANDON' })
      navigate('/')
    }
  }

  return (
    <div className="trial">
      <div className="trial-top">
        <div>
          <span className="kicker">
            Case {g.caseNo} · {crime.icon} {crime.title}
          </span>
          <h2>
            The People vs. {g.cat.name} <small>{persona.icon} {persona.name}</small>
          </h2>
        </div>
        <ol className="progress" aria-label="Trial progress">
          {STAGE_TITLES.map((t, i) => (
            <li key={t} className={i < g.stage ? 'done' : i === g.stage ? 'now' : ''}>
              <span>{i + 1}</span>
              <em>{t}</em>
            </li>
          ))}
        </ol>
      </div>

      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'court'} className={tab === 'court' ? 'active' : ''} onClick={() => setTab('court')}>⚖️ Court</button>
        <button role="tab" aria-selected={tab === 'tree'} className={tab === 'tree' ? 'active' : ''} onClick={() => setTab('tree')}>🌳 Case tree</button>
      </div>

      <div className="trial-grid">
        <section className={`court-col ${tab === 'court' ? 'show' : ''}`}>
          <div className="scene">
            <Courtroom
              cat={g.cat}
              catMood={moodFor(g)}
              judgeMood={judgeMood}
              sympathy={g.stats.s}
              speaker={line.speaker}
              stage={g.stage}
              twistId={getTwist(g.twistId).id}
              witness={crime.witness.emoji}
              thinking={thinking}
            />
          </div>

          <StatBars stats={g.stats} deltas={deltas} deltaKey={deltaKey} />

          <div className={`dialogue speaker-${line.speaker}`}>
            <div className="nameplate">{line.name}</div>
            <Typewriter key={lineKey} text={line.text} onDone={finishLine} />
          </div>

          {rec.thoughts.length > 0 && g.phase === 'prompt' && (
            <div className="spiral">
              {rec.thoughts.map((t, i) => (
                <div key={t} className="thought" style={{ marginLeft: `${i * 18}px` }}>
                  <span>💭</span> {t}
                </div>
              ))}
            </div>
          )}

          {g.phase === 'prompt' && lineDone && (
            <div className="choices">
              {stage.options.map((o) => (
                <button key={o.key} className={`choice ${o.key === 'galaxy' ? 'choice-galaxy' : ''}`} onClick={() => choose(o.key, o.tag)} style={{ '--tag': tags[o.tag].color }}>
                  <span className="choice-tag">
                    {tags[o.tag].label}
                    {o.tag === persona.tag && ' ★'}
                  </span>
                  <span className="choice-text">{o.text}</span>
                </button>
              ))}
              <button className="overthink" onClick={overthink} disabled={rec.thoughts.length >= MAX_THOUGHTS}>
                {rec.thoughts.length >= MAX_THOUGHTS ? (
                  <>🌌 Galaxy-brain answer unlocked</>
                ) : (
                  <>
                    🌀 Overthink ({rec.thoughts.length}/{MAX_THOUGHTS}) <small>−6 patience · +4 chaos</small>
                  </>
                )}
              </button>
            </div>
          )}

          {g.phase === 'reply' && lineDone && (
            <div className="reply-actions">
              {rec.inCharacter && !g.interrupted && <p className="in-character">★ In character! {persona.name} energy amplified the effect.</p>}
              {g.forced && <p className="forced">The trial has been cut short…</p>}
              <button className="btn btn-gold" onClick={next}>
                {isLast ? '🔨 Hear the verdict' : `Continue to ${STAGE_TITLES[g.stage + 1]} →`}
              </button>
            </div>
          )}

          <button className="link-btn" onClick={abandon}>Abandon case</button>
        </section>

        <aside className={`tree-col ${tab === 'tree' ? 'show' : ''}`}>
          <ThoughtTree game={g} />
        </aside>
      </div>
    </div>
  )
}
